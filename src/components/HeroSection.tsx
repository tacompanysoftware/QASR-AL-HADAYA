import { MessageCircle, ArrowDown } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface HeroSectionProps {
  t: TranslationDictionary;
  onExploreCollections: () => void;
  onOrderViaWhatsApp: () => void;
}

export function HeroSection({
  t,
  onExploreCollections,
  onOrderViaWhatsApp,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#00352B] text-[#F8F5EF] overflow-hidden border-b border-[#C9A34A]/25"
    >
      {/* Subtle architectural tone band without garish neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(0,75,58,0.85),rgba(0,53,43,0.96))]"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Brand Logo & Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 hero-reveal">
            <div className="flex items-center gap-4 sm:gap-5">
              <BrandLogo
                sizeClass="w-20 h-20 sm:w-24 sm:h-24"
                className="ring-2 ring-[#C9A34A]/65 shadow-lg"
              />
              <div className="space-y-1.5">
                <p className="text-xs sm:text-sm font-medium tracking-wider text-[#E4C878]">
                  {t.hero.eyebrow}
                </p>
                <div className="h-px w-24 bg-[#C9A34A]/60" />
                <p className="text-xs text-[#F8F5EF]/75">{t.brandSubtitle}</p>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.15rem,4.1vw,3.65rem)] font-bold leading-[1.18] text-[#F8F5EF] text-balance max-w-xl">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#F8F5EF]/85 max-w-xl">
              {t.hero.supporting}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onExploreCollections}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#C9A34A] text-[#151719] text-sm sm:text-base font-semibold hover:bg-[#E4C878] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F5EF]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOrderViaWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-[#C9A34A]/75 text-[#E4C878] bg-[#004B3A]/50 hover:bg-[#004B3A] text-sm sm:text-base font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C878]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Authentic Boutique Photography Composition */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch sm:h-[440px] hero-reveal-delayed">
            <div className="sm:col-span-7 relative rounded-lg overflow-hidden border border-[#C9A34A]/40 bg-[#004B3A] min-h-[260px] sm:h-full sm:min-h-0">
              <img
                src="/assets/aistudio/image_6003ef7b.png"
                alt={t.hero.photoCaptionPrimary}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151719]/85 via-[#151719]/40 to-transparent p-4">
                <p className="text-xs sm:text-sm font-medium text-[#F8F5EF]">
                  {t.hero.photoCaptionPrimary}
                </p>
              </div>
            </div>

            <div className="sm:col-span-5 grid grid-rows-2 gap-4 sm:h-full sm:min-h-0">
              <div className="relative rounded-lg overflow-hidden border border-[#C9A34A]/35 bg-[#004B3A] min-h-[180px] sm:h-full sm:min-h-0">
                <img
                  src="/assets/aistudio/image_57ad2601.png"
                  alt={t.hero.photoCaptionSecondary}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_75%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151719]/85 via-[#151719]/35 to-transparent p-3">
                  <p className="text-xs font-medium text-[#F8F5EF]">
                    {t.hero.photoCaptionSecondary}
                  </p>
                </div>
              </div>

              <div className="relative rounded-lg overflow-hidden border border-[#C9A34A]/35 bg-[#004B3A] min-h-[180px] sm:h-full sm:min-h-0">
                <img
                  src="/assets/aistudio/image_4251fd05.png"
                  alt={t.locationBadge}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151719]/80 via-[#151719]/30 to-transparent p-3">
                  <p className="text-xs font-medium text-[#E4C878]">
                    {t.locationBadge}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
