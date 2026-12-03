import { DEFAULT_STORE_SETTINGS } from '../data/catalog';
import { TRANSLATIONS } from '../data/translations';
import type {
  CollectionId,
  Language,
  OrderFormData,
  OrderFormErrors,
  ProductItem,
  StoreSettings,
} from '../types/store';

export const STORE_SETTINGS_STORAGE_KEY = 'qasr_al_hadaya_store_settings_v1';

export function sanitizePhoneForWhatsApp(rawNumber: string): string | null {
  const trimmed = rawNumber.trim();
  if (!trimmed) {
    return null;
  }
  let digits = trimmed.replace(/\D/g, '');
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }
  if (digits.length < 8) {
    return null;
  }
  return digits;
}

export function buildWhatsAppUrl(
  rawShopNumber: string,
  message: string
): string | null {
  const digits = sanitizePhoneForWhatsApp(rawShopNumber);
  if (!digits) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getEffectiveProductPrice(
  product: ProductItem,
  settings: StoreSettings
): string | null {
  const override = settings.productOverrides[product.id]?.priceDzd?.trim();
  if (override) {
    return override;
  }
  return product.defaultPriceDzd;
}

export function getEffectiveProductVariations(
  product: ProductItem,
  lang: Language,
  settings: StoreSettings
): string[] {
  const override = settings.productOverrides[product.id]?.variationsText?.trim();
  if (override) {
    return override
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return product.variations[lang];
}

export function getEffectiveAvailabilityNote(
  productId: string,
  settings: StoreSettings
): string | null {
  const note = settings.productOverrides[productId]?.availabilityNote?.trim();
  return note || null;
}

export function filterProducts(
  products: ProductItem[],
  collection: CollectionId,
  searchQuery: string,
  lang: Language
): ProductItem[] {
  const query = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCollection =
      collection === 'all' || product.collectionIds.includes(collection);
    if (!matchesCollection) {
      return false;
    }

    if (!query) {
      return true;
    }

    const haystack = [
      product.title[lang],
      product.title.ar,
      product.title.fr,
      product.title.en,
      product.subtitle[lang],
      product.description[lang],
      ...product.includedItems[lang],
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function validateOrderForm(
  form: OrderFormData,
  lang: Language
): OrderFormErrors {
  const copy = TRANSLATIONS[lang].orderModal.validation;
  const errors: OrderFormErrors = {};

  if (!form.customerName.trim()) {
    errors.customerName = copy.nameRequired;
  }
  if (!form.customerPhone.trim()) {
    errors.customerPhone = copy.phoneRequired;
  }
  if (form.fulfillment === 'delivery' && !form.deliveryAddress.trim()) {
    errors.deliveryAddress = copy.addressRequired;
  }

  return errors;
}

export function buildWhatsAppOrderMessage(
  form: OrderFormData,
  product: ProductItem | null,
  lang: Language,
  settings: StoreSettings
): string {
  const t = TRANSLATIONS[lang];
  const productName = product ? product.title[lang] : t.brandName;
  const effectivePrice = product
    ? getEffectiveProductPrice(product, settings)
    : null;
  const priceLine = effectivePrice
    ? `${effectivePrice} ${t.products.currencySuffix}`
    : t.products.priceOnRequest;

  const fulfillmentLabel =
    form.fulfillment === 'delivery'
      ? t.orderModal.deliveryOption
      : t.orderModal.pickupOption;

  if (lang === 'ar') {
    const lines = [
      'السلام عليكم قصر الهدايا (QASR AL-HADAYA)،',
      'أود طلب الهدية التالية:',
      `• المنتج: ${productName}`,
      `• الخيار: ${form.variation || t.orderModal.noVariation}`,
      `• السعر: ${priceLine}`,
      `• الاسم: ${form.customerName.trim() || '—'}`,
      `• الهاتف: ${form.customerPhone.trim() || '—'}`,
      `• الاستلام: ${fulfillmentLabel}`,
    ];
    if (form.fulfillment === 'delivery') {
      lines.push(`• العنوان: ${form.deliveryAddress.trim() || '—'}`);
    }
    if (form.giftMessage.trim()) {
      lines.push(`• رسالة الإهداء: ${form.giftMessage.trim()}`);
    }
    return lines.join('\n');
  }

  if (lang === 'fr') {
    const lines = [
      'Bonjour QASR AL-HADAYA,',
      'Je souhaite commander le cadeau suivant :',
      `• Produit : ${productName}`,
      `• Option : ${form.variation || t.orderModal.noVariation}`,
      `• Tarif : ${priceLine}`,
      `• Nom : ${form.customerName.trim() || '—'}`,
      `• Téléphone : ${form.customerPhone.trim() || '—'}`,
      `• Réception : ${fulfillmentLabel}`,
    ];
    if (form.fulfillment === 'delivery') {
      lines.push(`• Adresse : ${form.deliveryAddress.trim() || '—'}`);
    }
    if (form.giftMessage.trim()) {
      lines.push(`• Message cadeau : ${form.giftMessage.trim()}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Hello QASR AL-HADAYA,',
    'I would like to order the following gift:',
    `• Product: ${productName}`,
    `• Option: ${form.variation || t.orderModal.noVariation}`,
    `• Price: ${priceLine}`,
    `• Name: ${form.customerName.trim() || '—'}`,
    `• Phone: ${form.customerPhone.trim() || '—'}`,
    `• Fulfillment: ${fulfillmentLabel}`,
  ];
  if (form.fulfillment === 'delivery') {
    lines.push(`• Address: ${form.deliveryAddress.trim() || '—'}`);
  }
  if (form.giftMessage.trim()) {
    lines.push(`• Gift Note: ${form.giftMessage.trim()}`);
  }
  return lines.join('\n');
}

export function loadStoredSettings(): StoreSettings {
  if (typeof window === 'undefined') {
    return DEFAULT_STORE_SETTINGS;
  }
  try {
    const raw = window.localStorage.getItem(STORE_SETTINGS_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STORE_SETTINGS;
    }
    const parsed = JSON.parse(raw) as Partial<StoreSettings>;
    return {
      whatsappNumber: parsed.whatsappNumber ?? DEFAULT_STORE_SETTINGS.whatsappNumber,
      instagramHandle: parsed.instagramHandle ?? DEFAULT_STORE_SETTINGS.instagramHandle,
      facebookPage: parsed.facebookPage ?? DEFAULT_STORE_SETTINGS.facebookPage,
      address: {
        ...DEFAULT_STORE_SETTINGS.address,
        ...(parsed.address ?? {}),
      },
      aboutStory: {
        ...DEFAULT_STORE_SETTINGS.aboutStory,
        ...(parsed.aboutStory ?? {}),
      },
      productOverrides: parsed.productOverrides ?? {},
    };
  } catch {
    return DEFAULT_STORE_SETTINGS;
  }
}

export function saveStoredSettings(settings: StoreSettings): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORE_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage errors in restricted environments
  }
}
