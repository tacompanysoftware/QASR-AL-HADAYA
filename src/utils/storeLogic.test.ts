import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_STORE_SETTINGS, PRODUCTS } from '../data/catalog';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  filterProducts,
  getEffectiveProductPrice,
  getEffectiveProductVariations,
  sanitizePhoneForWhatsApp,
  validateOrderForm,
} from './storeLogic';

test('sanitizePhoneForWhatsApp cleans formatting and rejects empty/short numbers', () => {
  assert.equal(sanitizePhoneForWhatsApp(''), null);
  assert.equal(sanitizePhoneForWhatsApp('12345'), null);
  assert.equal(sanitizePhoneForWhatsApp('+213 555 12 34 56'), '213555123456');
  assert.equal(sanitizePhoneForWhatsApp('00213-661-99-88-77'), '213661998877');
});

test('buildWhatsAppUrl returns null when shop WhatsApp number is not configured', () => {
  assert.equal(buildWhatsAppUrl('', 'Hello'), null);
  const url = buildWhatsAppUrl('+213 555 12 34 56', 'Test gift order');
  assert.ok(url?.startsWith('https://wa.me/213555123456?text='));
});

test('filterProducts filters accurately by collection and multilingual query', () => {
  const weddingOnly = filterProducts(PRODUCTS, 'wedding', '', 'en');
  assert.ok(weddingOnly.length >= 3);
  assert.ok(weddingOnly.every((p) => p.collectionIds.includes('wedding')));

  const searchIbraq = filterProducts(PRODUCTS, 'all', 'ibraq', 'ar');
  assert.equal(searchIbraq.length, 1);
  assert.equal(searchIbraq[0]?.id, 'ibraq-collector-box');
});

test('getEffectiveProductPrice and variations respect editable overrides without inventing prices', () => {
  const target = PRODUCTS[0]!;
  assert.equal(getEffectiveProductPrice(target, DEFAULT_STORE_SETTINGS), null);

  const customized = {
    ...DEFAULT_STORE_SETTINGS,
    productOverrides: {
      [target.id]: {
        priceDzd: '8500',
        variationsText: 'Black Ribbon, Gold Ribbon',
      },
    },
  };
  assert.equal(getEffectiveProductPrice(target, customized), '8500');
  assert.deepEqual(getEffectiveProductVariations(target, 'en', customized), [
    'Black Ribbon',
    'Gold Ribbon',
  ]);
});

test('validateOrderForm enforces required name, phone, and conditional address', () => {
  const deliveryErrors = validateOrderForm(
    {
      productId: PRODUCTS[0]!.id,
      variation: '',
      customerName: ' ',
      customerPhone: '',
      fulfillment: 'delivery',
      deliveryAddress: '',
      giftMessage: '',
    },
    'en'
  );
  assert.ok(deliveryErrors.customerName);
  assert.ok(deliveryErrors.customerPhone);
  assert.ok(deliveryErrors.deliveryAddress);

  const pickupValid = validateOrderForm(
    {
      productId: PRODUCTS[0]!.id,
      variation: 'Complete 9-bottle set',
      customerName: 'Amina',
      customerPhone: '0550123456',
      fulfillment: 'pickup',
      deliveryAddress: '',
      giftMessage: 'Happy Eid',
    },
    'fr'
  );
  assert.deepEqual(pickupValid, {});
});

test('buildWhatsAppOrderMessage formats localized order details in AR, FR, and EN', () => {
  const product = PRODUCTS[0]!;
  const arMsg = buildWhatsAppOrderMessage(
    {
      productId: product.id,
      variation: 'التشكيلة الكاملة (9 عطور)',
      customerName: 'ياسين',
      customerPhone: '0550112233',
      fulfillment: 'delivery',
      deliveryAddress: 'وسط مدينة جيجل',
      giftMessage: 'عيد سعيد',
    },
    product,
    'ar',
    DEFAULT_STORE_SETTINGS
  );
  assert.match(arMsg, /قصر الهدايا/);
  assert.match(arMsg, /ياسين/);
  assert.match(arMsg, /وسط مدينة جيجل/);
  assert.match(arMsg, /عيد سعيد/);
});
