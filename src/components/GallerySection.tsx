import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/catalog';
import type { TranslationDictionary } from '../data/translations';
import type { GalleryItem, Language } from '../types/store';

interface GallerySectionProps {
  lang: Language;
  t: TranslationDictionary;
  onInquireGalleryItem: (item: GalleryItem) => void;
}

export function GallerySection({
  lang,
  t,
  onInquireGalleryItem,
}: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] ?? null : null;

  const handlePrev = () => {
    setActiveIndex((prev) => {
      if (prev === null) return 0;
      return (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    });
  };

  const handleNext = () => {
    setActiveIndex((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % GALLERY_ITEMS.length;
    });
  };

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        if (lang === 'ar') {
          handlePrev();
        } else {
          handleNext();
        }
      } else if (event.key === 'ArrowLeft') {
        if (lang === 'ar') {
          handleNext();
        } else {
          handlePrev();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, lang]);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 py-16 sm:py-20 bg-[#F8F5EF] border-b border-[#004B3A]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 space-y-3">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#004B3A]">
            {t.gallery.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#151719] text-balance">
            {t.gallery.title}
          </h2>
          <div className="h-0.5 w-16 bg-[#C9A34A]" />
          <p className="text-sm sm:text-base text-[#151719]/75 leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Balanced 12-cell editorial grid using 11 authentic photos (item 0 spans 2x2) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[180px] sm:auto-rows-[210px]">
          {GALLERY_ITEMS.map((item, idx) => {
            const isHeroTile = idx === 0;
            const spanClass = isHeroTile ? 'col-span-2 row-span-2' : 'col-span-1 row-span-1';
            const objectPos =
              item.id === 'gal-1'
                ? 'object-[50%_20%]'
                : item.id === 'gal-2'
                ? 'object-[50%_75%]'
                : 'object-center';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${item.caption[lang]} — ${item.category[lang]}`}
                className={`${spanClass} group relative rounded-lg overflow-hidden border border-[#004B3A]/15 hover:border-[#C9A34A] bg-white text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A]`}
              >
                <img
                  src={item.image}
                  alt={item.caption[lang]}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${objectPos} transition-transform duration-300 group-hover:scale-[1.04]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151719]/80 via-[#151719]/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3 sm:p-4">
                  <span className="self-end inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#00352B]/80 text-[#E4C878] border border-[#C9A34A]/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#E4C878]">
                      {item.category[lang]}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#F8F5EF] line-clamp-2">
                      {item.caption[lang]}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption[lang]}
          className="fixed inset-0 z-50 bg-[#151719]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#00352B] border border-[#C9A34A]/45 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#C9A34A]/25">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#E4C878] font-medium">
                <span>{activeItem.category[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#F8F5EF]/80">
                  {activeIndex + 1} {t.gallery.counterSeparator}{' '}
                  {GALLERY_ITEMS.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={t.gallery.close}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#F8F5EF] hover:bg-[#004B3A] hover:text-[#E4C878] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Display */}
            <div className="relative bg-[#151719] flex items-center justify-center h-[52vh] sm:h-[62vh]">
              <img
                src={activeItem.image}
                alt={activeItem.caption[lang]}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.gallery.previous}
                className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#00352B]/90 border border-[#C9A34A]/50 text-[#E4C878] hover:bg-[#004B3A] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? (
                  <ChevronRight className="w-5 h-5" />
                ) : (
                  <ChevronLeft className="w-5 h-5" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label={t.gallery.next}
                className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#00352B]/90 border border-[#C9A34A]/50 text-[#E4C878] hover:bg-[#004B3A] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? (
                  <ChevronLeft className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C9A34A]/25">
              <p className="text-sm sm:text-base text-[#F8F5EF]">
                {activeItem.caption[lang]}
              </p>

              <button
                type="button"
                onClick={() => {
                  const target = activeItem;
                  setActiveIndex(null);
                  onInquireGalleryItem(target);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#C9A34A] text-[#151719] hover:bg-[#E4C878] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.gallery.inquireGift}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
