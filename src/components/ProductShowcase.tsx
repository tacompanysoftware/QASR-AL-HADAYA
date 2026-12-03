import { Eye, MessageCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import { COLLECTIONS } from '../data/catalog';
import type { TranslationDictionary } from '../data/translations';
import type {
  CollectionId,
  Language,
  ProductItem,
  StoreSettings,
} from '../types/store';
import {
  getEffectiveAvailabilityNote,
  getEffectiveProductPrice,
  getEffectiveProductVariations,
} from '../utils/storeLogic';

interface ProductShowcaseProps {
  lang: Language;
  t: TranslationDictionary;
  products: ProductItem[];
  activeCollection: CollectionId;
  onChangeCollection: (id: CollectionId) => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  settings: StoreSettings;
  onViewProduct: (product: ProductItem) => void;
  onOrderProduct: (product: ProductItem, variation?: string) => void;
  onOpenSettings: () => void;
}

export function ProductShowcase({
  lang,
  t,
  products,
  activeCollection,
  onChangeCollection,
  searchQuery,
  onChangeSearch,
  settings,
  onViewProduct,
  onOrderProduct,
  onOpenSettings,
}: ProductShowcaseProps) {
  return (
    <section
      id="products"
      className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#004B3A]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#004B3A]">
              {t.products.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#151719] text-balance">
              {t.products.title}
            </h2>
            <div className="h-0.5 w-16 bg-[#C9A34A]" />
            <p className="text-sm sm:text-base text-[#151719]/75 leading-relaxed">
              {t.products.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-2 text-xs font-medium text-[#004B3A] border border-[#004B3A]/25 rounded-md hover:border-[#C9A34A] hover:bg-[#F8F5EF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>{t.products.customizeHint}</span>
          </button>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#004B3A]/10">
          <div
            role="tablist"
            aria-label={t.collections.eyebrow}
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCollection === 'all'}
              onClick={() => onChangeCollection('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeCollection === 'all'
                  ? 'bg-[#004B3A] text-[#F8F5EF]'
                  : 'bg-[#F8F5EF] text-[#151719]/80 hover:text-[#004B3A] hover:bg-[#F8F5EF]/70 border border-[#004B3A]/10'
              }`}
            >
              {t.collections.allTab}
            </button>

            {COLLECTIONS.map((col) => {
              const isSelected = activeCollection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeCollection(col.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#004B3A] text-[#F8F5EF]'
                      : 'bg-[#F8F5EF] text-[#151719]/80 hover:text-[#004B3A] border border-[#004B3A]/10'
                  }`}
                >
                  {col.title[lang]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <label htmlFor="product-search" className="sr-only">
              {t.products.searchPlaceholder}
            </label>
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#151719]/45 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
            />
            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder={t.products.searchPlaceholder}
              className="w-full ps-9 pe-9 py-2.5 text-sm rounded-md bg-[#F8F5EF] border border-[#004B3A]/15 text-[#151719] placeholder:text-[#151719]/45 focus:outline-none focus:border-[#C9A34A]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onChangeSearch('')}
                aria-label={t.products.clearFilters}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 text-[#151719]/50 hover:text-[#151719] p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="py-16 text-center bg-[#F8F5EF] rounded-lg border border-[#004B3A]/10 space-y-4">
            <p className="text-base text-[#151719]/75">{t.products.emptyState}</p>
            <button
              type="button"
              onClick={() => {
                onChangeCollection('all');
                onChangeSearch('');
              }}
              className="px-5 py-2.5 text-sm font-semibold rounded-md bg-[#004B3A] text-[#F8F5EF] hover:bg-[#00352B] transition-colors cursor-pointer"
            >
              {t.products.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {products.map((product) => {
              const price = getEffectiveProductPrice(product, settings);
              const variations = getEffectiveProductVariations(
                product,
                lang,
                settings
              );
              const availability = getEffectiveAvailabilityNote(
                product.id,
                settings
              );

              const objectPos =
                product.id === 'ibraq-collector-box'
                  ? 'object-[50%_75%]'
                  : product.id === 'royal-engagement-quran-box'
                  ? 'object-[50%_20%]'
                  : 'object-center';

              return (
                <article
                  key={product.id}
                  data-testid="product-card"
                  className="group flex flex-col bg-[#F8F5EF] rounded-lg overflow-hidden border border-[#004B3A]/12 hover:border-[#C9A34A] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#00352B]/10">
                    <img
                      src={product.image}
                      alt={product.title[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${objectPos} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  </div>

                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-2">
                      {/* Unboxed quiet metadata line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#004B3A]/80">
                        <span>{product.subtitle[lang]}</span>
                        {availability && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#8E6F24]">{availability}</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#151719] leading-snug">
                        {product.title[lang]}
                      </h3>

                      <p className="text-sm font-semibold text-[#004B3A] tabular-nums">
                        {price
                          ? `${price} ${t.products.currencySuffix}`
                          : t.products.priceOnRequest}
                      </p>

                      {variations.length > 0 && (
                        <p className="text-xs text-[#151719]/65">
                          <span className="font-medium text-[#151719]/80">
                            {t.products.variationsLabel}:{' '}
                          </span>
                          {variations.join(' · ')}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#004B3A]/10">
                      <button
                        type="button"
                        onClick={() => onViewProduct(product)}
                        className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-md border border-[#004B3A]/30 text-[#004B3A] hover:bg-white hover:border-[#C9A34A] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-4 h-4 shrink-0" />
                        <span>{t.products.viewProduct}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOrderProduct(product, variations[0])}
                        className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-md bg-[#C9A34A] text-[#151719] hover:bg-[#E4C878] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>{t.products.orderWhatsapp}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
