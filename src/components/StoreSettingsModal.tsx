import { useEffect, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { DEFAULT_STORE_SETTINGS, PRODUCTS } from '../data/catalog';
import type { TranslationDictionary } from '../data/translations';
import type { Language, StoreSettings } from '../types/store';

interface StoreSettingsModalProps {
  isOpen: boolean;
  lang: Language;
  t: TranslationDictionary;
  settings: StoreSettings;
  onSave: (next: StoreSettings) => void;
  onClose: () => void;
}

export function StoreSettingsModal({
  isOpen,
  lang,
  t,
  settings,
  onSave,
  onClose,
}: StoreSettingsModalProps) {
  const [draft, setDraft] = useState<StoreSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(settings);
      setSavedNotice(false);
    }
  }, [isOpen, settings]);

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

  const updateProductField = (
    productId: string,
    field: 'priceDzd' | 'variationsText' | 'availabilityNote',
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      productOverrides: {
        ...prev.productOverrides,
        [productId]: {
          ...prev.productOverrides[productId],
          [field]: value,
        },
      },
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReset = () => {
    setDraft(DEFAULT_STORE_SETTINGS);
    onSave(DEFAULT_STORE_SETTINGS);
    setSavedNotice(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 bg-[#151719]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#F8F5EF] rounded-lg overflow-hidden border border-[#C9A34A]/50 shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#00352B] text-[#F8F5EF] flex items-center justify-between border-b border-[#C9A34A]/30">
          <div>
            <h2
              id="settings-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-[#E4C878]"
            >
              {t.settingsModal.title}
            </h2>
            <p className="text-xs text-[#F8F5EF]/80 mt-0.5">
              {t.settingsModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.settingsModal.closeButton}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#F8F5EF] hover:bg-[#004B3A] hover:text-[#E4C878] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-6">
          {/* Contact & Brand Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="store-whatsapp"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.settingsModal.whatsappLabel}
              </label>
              <input
                id="store-whatsapp"
                type="tel"
                dir="ltr"
                value={draft.whatsappNumber}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    whatsappNumber: e.target.value,
                  }))
                }
                placeholder={t.settingsModal.whatsappPlaceholder}
                className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              />
              <p className="text-[11px] text-[#151719]/65">
                {t.settingsModal.whatsappHelp}
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="store-instagram"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.settingsModal.instagramLabel}
              </label>
              <input
                id="store-instagram"
                type="text"
                dir="ltr"
                value={draft.instagramHandle}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    instagramHandle: e.target.value,
                  }))
                }
                placeholder="@qasralhadaya"
                className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="store-facebook"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.settingsModal.facebookLabel}
              </label>
              <input
                id="store-facebook"
                type="text"
                dir="ltr"
                value={draft.facebookPage}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    facebookPage: e.target.value,
                  }))
                }
                placeholder="QasrAlHadayaJijel"
                className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="store-address"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.settingsModal.addressLabel}
              </label>
              <input
                id="store-address"
                type="text"
                value={draft.address[lang]}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    address: { ...prev.address, [lang]: e.target.value },
                  }))
                }
                className="w-full px-3 py-2.5 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="store-story"
                className="block text-xs font-semibold text-[#00352B]"
              >
                {t.settingsModal.storyLabel}
              </label>
              <textarea
                id="store-story"
                rows={3}
                value={draft.aboutStory[lang]}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    aboutStory: { ...prev.aboutStory, [lang]: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm rounded-md bg-white border border-[#004B3A]/20 text-[#151719] focus:outline-none focus:border-[#C9A34A]"
              />
            </div>
          </div>

          {/* Per-Product Editable Price / Variations / Availability */}
          <div className="space-y-3 pt-4 border-t border-[#004B3A]/15">
            <h3 className="text-sm font-bold text-[#00352B]">
              {t.settingsModal.productsSectionTitle}
            </h3>

            <div className="space-y-3">
              {PRODUCTS.map((product) => {
                const override = draft.productOverrides[product.id] ?? {};
                return (
                  <div
                    key={product.id}
                    className="p-3.5 rounded-md bg-white border border-[#004B3A]/15 space-y-2.5"
                  >
                    <p className="text-xs sm:text-sm font-bold text-[#151719]">
                      {product.title[lang]}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        aria-label={`${product.title[lang]} — ${t.settingsModal.pricePlaceholder}`}
                        value={override.priceDzd ?? ''}
                        onChange={(e) =>
                          updateProductField(product.id, 'priceDzd', e.target.value)
                        }
                        placeholder={t.settingsModal.pricePlaceholder}
                        className="px-2.5 py-2 text-xs rounded border border-[#004B3A]/20 focus:outline-none focus:border-[#C9A34A]"
                      />
                      <input
                        type="text"
                        aria-label={`${product.title[lang]} — ${t.settingsModal.variationsPlaceholder}`}
                        value={override.variationsText ?? ''}
                        onChange={(e) =>
                          updateProductField(
                            product.id,
                            'variationsText',
                            e.target.value
                          )
                        }
                        placeholder={t.settingsModal.variationsPlaceholder}
                        className="px-2.5 py-2 text-xs rounded border border-[#004B3A]/20 focus:outline-none focus:border-[#C9A34A]"
                      />
                      <input
                        type="text"
                        aria-label={`${product.title[lang]} — ${t.settingsModal.availabilityPlaceholder}`}
                        value={override.availabilityNote ?? ''}
                        onChange={(e) =>
                          updateProductField(
                            product.id,
                            'availabilityNote',
                            e.target.value
                          )
                        }
                        placeholder={t.settingsModal.availabilityPlaceholder}
                        className="px-2.5 py-2 text-xs rounded border border-[#004B3A]/20 focus:outline-none focus:border-[#C9A34A]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {savedNotice && (
            <div
              role="status"
              className="flex items-center gap-2 p-3 rounded-md bg-[#004B3A] text-[#F8F5EF] text-xs font-medium"
            >
              <Check className="w-4 h-4 text-[#E4C878]" />
              <span>{t.settingsModal.savedMessage}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#004B3A]/15">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#004B3A]/25 text-xs font-semibold text-[#151719]/80 hover:text-[#151719] hover:bg-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.settingsModal.resetButton}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-md border border-[#004B3A]/25 text-xs sm:text-sm font-semibold text-[#00352B] hover:bg-white transition-colors cursor-pointer"
              >
                {t.settingsModal.closeButton}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-md bg-[#C9A34A] text-[#151719] hover:bg-[#E4C878] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.settingsModal.saveButton}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
