import { useEffect, useState } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';
import type { Language, ProductItem, StoreSettings } from '../types/store';
import {
  getEffectiveAvailabilityNote,
  getEffectiveProductPrice,
  getEffectiveProductVariations,
} from '../utils/storeLogic';

interface ProductModalProps {
  product: ProductItem | null;
  lang: Language;
  t: TranslationDictionary;
  settings: StoreSettings;
  onClose: () => void;
  onOrderViaWhatsApp: (product: ProductItem, variation: string) => void;
}

export function ProductModal({
  product,
  lang,
  t,
  settings,
  onClose,
  onOrderViaWhatsApp,
}: ProductModalProps) {
  const variations = product
    ? getEffectiveProductVariations(product, lang, settings)
    : [];
  const [selectedVariation, setSelectedVariation] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedVariation(variations[0] ?? '');
    }
  }, [product?.id, lang]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const price = getEffectiveProductPrice(product, settings);
  const availability = getEffectiveAvailabilityNote(product.id, settings);
  const included = product.includedItems[lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 bg-[#151719]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#F8F5EF] rounded-lg overflow-hidden border border-[#C9A34A]/50 shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#00352B] text-[#F8F5EF] border-b border-[#C9A34A]/30">
          <span className="text-xs sm:text-sm font-medium text-[#E4C878]">
            {product.subtitle[lang]}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.products.closeModal}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#F8F5EF] hover:bg-[#004B3A] hover:text-[#E4C878] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#151719] flex items-center justify-center min-h-[260px] md:min-h-[380px]">
            <img
              src={product.image}
              alt={product.title[lang]}
              referrerPolicy="no-referrer"
              className="w-full h-full max-h-[420px] object-contain"
            />
          </div>

          <div className="md:col-span-6 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="space-y-2">
                <h2
                  id="product-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#151719]"
                >
                  {product.title[lang]}
                </h2>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-base sm:text-lg font-bold text-[#004B3A] tabular-nums">
                    {price
                      ? `${price} ${t.products.currencySuffix}`
                      : t.products.priceOnRequest}
                  </span>
                  {availability && (
                    <span className="text-xs font-medium text-[#8E6F24]">
                      · {availability}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#151719]/80 leading-relaxed">
                {product.description[lang]}
              </p>

              {included.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#004B3A]/12">
                  <h3 className="text-xs font-semibold text-[#004B3A]">
                    {t.products.includedLabel}
                  </h3>
                  <ul className="space-y-1.5">
                    {included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#151719]/80"
                      >
                        <Check className="w-4 h-4 text-[#C9A34A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {variations.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#004B3A]/12">
                  <p className="text-xs font-semibold text-[#004B3A]">
                    {t.products.variationsLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {variations.map((option) => {
                      const active = selectedVariation === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedVariation(option)}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#004B3A] text-[#F8F5EF] border-[#004B3A]'
                              : 'bg-white text-[#151719] border-[#004B3A]/20 hover:border-[#C9A34A]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#004B3A]/12">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOrderViaWhatsApp(product, selectedVariation);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#C9A34A] text-[#151719] hover:bg-[#E4C878] text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.products.orderWhatsapp}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
