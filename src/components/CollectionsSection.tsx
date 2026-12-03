import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../data/catalog';
import type { TranslationDictionary } from '../data/translations';
import type { CollectionId, Language } from '../types/store';

interface CollectionsSectionProps {
  lang: Language;
  t: TranslationDictionary;
  onSelectCollection: (id: CollectionId) => void;
}

export function CollectionsSection({
  lang,
  t,
  onSelectCollection,
}: CollectionsSectionProps) {
  return (
    <section
      id="collections"
      className="scroll-mt-20 py-16 sm:py-20 bg-[#F8F5EF] border-b border-[#004B3A]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 space-y-3">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#004B3A]">
            {t.collections.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#151719] text-balance">
            {t.collections.title}
          </h2>
          <div className="h-0.5 w-16 bg-[#C9A34A]" />
          <p className="text-sm sm:text-base text-[#151719]/75 leading-relaxed">
            {t.collections.subtitle}
          </p>
        </div>

        {/* 2 Featured + 3 Secondary editorial grid (no empty trailing cell) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 lg:gap-7">
          {COLLECTIONS.map((col, index) => {
            const isFeaturedRow = index < 2;
            const spanClass = isFeaturedRow
              ? 'md:col-span-3'
              : 'md:col-span-2';
            const objectPos =
              col.id === 'wedding'
                ? 'object-[50%_20%]'
                : col.id === 'perfumes'
                ? 'object-[50%_75%]'
                : 'object-center';

            return (
              <article
                key={col.id}
                className={`${spanClass} group flex flex-col bg-white rounded-lg overflow-hidden border border-[#004B3A]/12 hover:border-[#C9A34A] transition-all duration-200 hover:-translate-y-0.5`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#00352B]/10">
                  <img
                    src={col.image}
                    alt={col.title[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${objectPos} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#00352B]">
                      {col.title[lang]}
                    </h3>
                    <p className="text-sm text-[#151719]/75 leading-relaxed">
                      {col.description[lang]}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectCollection(col.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B3A] hover:text-[#C9A34A] transition-colors cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A] rounded"
                    >
                      <span>{t.collections.exploreButton}</span>
                      <ArrowUpRight className="w-4 h-4" />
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
