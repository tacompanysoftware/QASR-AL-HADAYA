import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Settings2, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { TranslationDictionary } from '../data/translations';
import type {
  FulfillmentType,
  Language,
  OrderFormData,
  OrderFormErrors,
  StoreSettings,
} from '../types/store';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  getEffectiveProductPrice,
  getEffectiveProductVariations,
  validateOrderForm,
} from '../utils/storeLogic';

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  initialProductId: string;
  initialVariation: string;
  initialNote?: string;
  lang: Language;
  t: TranslationDictionary;
  settings: StoreSettings;
  onClose: () => void;
  onOpenSettings: () => void;
}

export function WhatsAppOrderModal({
  isOpen,
  initialProductId,
  initialVariation,
  initialNote = '',
  lang,
  t,
  settings,
  onClose,
  onOpenSettings,
}: WhatsAppOrderModalProps) {
  const [form, setForm] = useState<OrderFormData>({
    productId: initialProductId || PRODUCTS[0]!.id,
    variation: initialVariation,
    customerName: '',
    customerPhone: '',
    fulfillment: 'delivery',
    deliveryAddress: '',
    giftMessage: initialNote,
  });
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [copied, setCopied] = useState(false);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === form.productId) ?? PRODUCTS[0]!,
    [form.productId]
  );

  const availableVariations = useMemo(
    () => getEffectiveProductVariations(selectedProduct, lang, settings),
    [selectedProduct, lang, settings]
  );

  useEffect(() => {
    if (!isOpen) return;
    const nextProduct =
      PRODUCTS.find((p) => p.id === initialProductId) ?? PRODUCTS[0]!;
    const nextVars = getEffectiveProductVariations(nextProduct, lang, settings);
    setForm((prev) => ({
      ...prev,
      productId: nextProduct.id,
      variation: initialVariation || nextVars[0] || '',
      giftMessage: initialNote || prev.giftMessage,
    }));
    setErrors({});
    setCopied(false);
  }, [isOpen, initialProductId, initialVariation, initialNote, lang, settings]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const orderMessage = buildWhatsAppOrderMessage(
    form,
    selectedProduct,
    lang,
    settings
  );
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, orderMessage);
  const price = getEffectiveProductPrice(selectedProduct, settings);

  const handleProductChange = (newId: string) => {
    const nextProd = PRODUCTS.find((p) => p.id === newId) ?? PRODUCTS[0]!;
    const nextVars = getEffectiveProductVariations(nextProd, lang, settings);
    setForm((prev) => ({
      ...prev,
      productId: nextProd.id,
      variation: nextVars[0] ?? '',
    }));
  };

  const handleFulfillmentChange = (mode: FulfillmentType) => {
    setForm((prev) => ({ ...prev, fulfillment: mode }));
    if (mode === 'pickup' && errors.deliveryAddress) {
      setErrors((prev) => ({ ...prev, deliveryAddress: undefined }));
    }
  };

  const handleCopyMessage = async () => {
    const nextErrors = validateOrderForm(form, lang);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleWhatsAppLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const nextErrors = validateOrderForm(form, lang);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 bg-[#151719]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#F8F5EF] rounded-lg overflow-hidden border border-[#C9A34A]/50 shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#00352B] text-[#F8F5EF] flex items-center justify-between border-b border-[#C9A34A]/30">
          <div>
            <h2
              id="order-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-[#E4C878]"
            >
              {t.orderModal.title}
            </h2>
            <p className="text-xs text-[#F8F5EF]/80 mt-0.5">
              {t.orderModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.products.closeModal}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#F8F5EF] hover:bg-[#004B3A] hover:text-[#E4C878] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Selected Product Preview Bar */}
          <div className="flex items-center gap-4 p-3 rounded-lg bg-white border border-[#004B3A]/15">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.title[lang]}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded object-cover shrink-0 border border-[#C9A34A]/35"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-[#004B3A]">
                {selectedProduct.subtitle[lang]}
              </p>
              <p className="text-sm font-bold text-[#151719] truncate">
                {selectedProduct.title[lang]}
              </p>
              <p className="text-xs font-semibold text-[#8E6F24] tabular-nums">
                {price
                  ? `${price} ${t.products.currencySuffix}`
                  : t.products.priceOnRequest}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="order-product"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.orderModal.productLabel}
              </label>
              <select
                id="order-product"
                value={form.productId}
                onChange={(e) => handleProductChange(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="order-variation"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.orderModal.variationLabel}
              </label>
              <select
                id="order-variation"
                value={form.variation}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, variation: e.target.value }))
                }
                className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              >
                {availableVariations.length > 0 ? (
                  availableVariations.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))
                ) : (
                  <option value={t.orderModal.noVariation}>
                    {t.orderModal.noVariation}
                  </option>
                )}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="order-name"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.orderModal.nameLabel}
              </label>
              <input
                id="order-name"
                type="text"
                value={form.customerName}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, customerName: e.target.value }));
                  if (errors.customerName) {
                    setErrors((prev) => ({ ...prev, customerName: undefined }));
                  }
                }}
                placeholder={t.orderModal.namePlaceholder}
                className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              />
              {errors.customerName && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {errors.customerName}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="order-phone"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.orderModal.phoneLabel}
              </label>
              <input
                id="order-phone"
                type="tel"
                dir="ltr"
                value={form.customerPhone}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, customerPhone: e.target.value }));
                  if (errors.customerPhone) {
                    setErrors((prev) => ({ ...prev, customerPhone: undefined }));
                  }
                }}
                placeholder={t.orderModal.phonePlaceholder}
                className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              />
              {errors.customerPhone && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {errors.customerPhone}
                </p>
              )}
            </div>

            {/* Fulfillment Mode */}
            <div className="sm:col-span-2 space-y-2">
              <span className="block text-xs font-semibold text-[#00352B]">
                {t.orderModal.fulfillmentLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleFulfillmentChange('delivery')}
                  className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-md border text-start transition-colors cursor-pointer ${
                    form.fulfillment === 'delivery'
                      ? 'bg-[#004B3A] text-[#F8F5EF] border-[#004B3A]'
                      : 'bg-white text-[#151719] border-[#004B3A]/20 hover:border-[#C9A34A]'
                  }`}
                >
                  {t.orderModal.deliveryOption}
                </button>
                <button
                  type="button"
                  onClick={() => handleFulfillmentChange('pickup')}
                  className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-md border text-start transition-colors cursor-pointer ${
                    form.fulfillment === 'pickup'
                      ? 'bg-[#004B3A] text-[#F8F5EF] border-[#004B3A]'
                      : 'bg-white text-[#151719] border-[#004B3A]/20 hover:border-[#C9A34A]'
                  }`}
                >
                  {t.orderModal.pickupOption}
                </button>
              </div>
            </div>

            {form.fulfillment === 'delivery' && (
              <div className="sm:col-span-2 space-y-1.5">
                <label
                  htmlFor="order-address"
                  className="block text-xs font-semibold text-[#00352B]"
                >
                  {t.orderModal.addressLabel}
                </label>
                <input
                  id="order-address"
                  type="text"
                  value={form.deliveryAddress}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      deliveryAddress: e.target.value,
                    }));
                    if (errors.deliveryAddress) {
                      setErrors((prev) => ({
                        ...prev,
                        deliveryAddress: undefined,
                      }));
                    }
                  }}
                  placeholder={t.orderModal.addressPlaceholder}
                  className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
                />
                {errors.deliveryAddress && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {errors.deliveryAddress}
                  </p>
                )}
              </div>
            )}

            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="order-gift-note"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.orderModal.giftMessageLabel}
              </label>
              <textarea
                id="order-gift-note"
                rows={2}
                value={form.giftMessage}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, giftMessage: e.target.value }))
                }
                placeholder={t.orderModal.giftMessagePlaceholder}
                className="w-full px-3 py-2 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              />
            </div>
          </div>

          {/* Prepared Message Preview */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#00352B]">
              {t.orderModal.previewLabel}
            </p>
            <pre
              data-testid="whatsapp-message-preview"
              className="whitespace-pre-wrap font-sans text-xs leading-relaxed p-3.5 rounded-md bg-white border border-[#004B3A]/15 text-[#151719]/85"
            >
              {orderMessage}
            </pre>
          </div>

          {/* Missing verified WhatsApp number notice */}
          {!whatsappUrl && (
            <div className="p-4 rounded-md bg-[#00352B]/6 border border-[#C9A34A]/50 space-y-2.5">
              <p className="text-xs sm:text-sm font-bold text-[#00352B]">
                {t.orderModal.missingWhatsappTitle}
              </p>
              <p className="text-xs text-[#151719]/80 leading-relaxed">
                {t.orderModal.missingWhatsappBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSettings();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#004B3A] text-[#F8F5EF] hover:bg-[#00352B] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5 text-[#E4C878]" />
                <span>{t.orderModal.configureWhatsappAction}</span>
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-[#004B3A]/12">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppLinkClick}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#C9A34A] text-[#151719] hover:bg-[#E4C878] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.orderModal.sendButton}</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleCopyMessage}
              className={`${
                whatsappUrl ? 'sm:w-auto' : 'flex-1'
              } inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#004B3A]/30 bg-white text-[#00352B] hover:border-[#C9A34A] text-sm font-semibold transition-colors cursor-pointer`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#004B3A]" />
                  <span>{t.orderModal.copiedButton}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{t.orderModal.copyButton}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
