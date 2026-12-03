import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { OCCASIONS } from '../data/catalog';
import type { TranslationDictionary } from '../data/translations';
import type { CollectionId, Language, OccasionInfo } from '../types/store';

interface OccasionsSectionProps {
  lang: Language;
  t: TranslationDictionary;
  onSelectOccasionCollection: (collectionId: CollectionId) => void;
  onInquireOccasion: (occasion: OccasionInfo) => void;
}

export function OccasionsSection({
  lang,
  t,
  onSelectOccasionCollection,
  onInquireOccasion,
}: OccasionsSectionProps) {
  return (
    <section
      id="occasions"
      className="scroll-mt-20 py-16 sm:py-20 bg-[#00352B] text-[#F8F5EF] border-b border-[#C9A34A]/25"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 space-y-3">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#E4C878]">
            {t.occasions.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F8F5EF] text-balance">
            {t.occasions.title}
          </h2>
          <div className="h-0.5 w-16 bg-[#C9A34A]" />
          <p className="text-sm sm:text-base text-[#F8F5EF]/80 leading-relaxed">
            {t.occasions.subtitle}
          </p>
        </div>

        {/* 2 + 3 Editorial Emerald Occasion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {OCCASIONS.map((occasion, idx) => {
            const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            const objectPos =
              occasion.id === 'wedding'
                ? 'object-[50%_20%]'
                : occasion.id === 'eid'
                ? 'object-[50%_75%]'
                : 'object-center';
            return (
              <article
                key={occasion.id}
                className={`${spanClass} group flex flex-col bg-[#004B3A]/85 rounded-lg overflow-hidden border border-[#C9A34A]/35 hover:border-[#E4C878] transition-colors`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#00352B]">
                  <img
                    src={occasion.image}
                    alt={occasion.title[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${objectPos} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00352B]/85 via-transparent to-transparent" />
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#E4C878]">
                      {occasion.title[lang]}
                    </h3>
                    <p className="text-sm text-[#F8F5EF]/80 leading-relaxed">
                      {occasion.subtitle[lang]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#C9A34A]/20">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectOccasionCollection(occasion.targetCollection)
                      }
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F8F5EF] hover:text-[#E4C878] transition-colors cursor-pointer"
                    >
                      <span>{t.occasions.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onInquireOccasion(occasion)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#C9A34A] text-[#151719] hover:bg-[#E4C878] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t.occasions.inquireLabel}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
