import { MapPin, MessageCircle } from 'lucide-react';
import { BOUTIQUE_TEAM_IMAGE } from '../data/catalog';
import type { TranslationDictionary } from '../data/translations';
import type { Language, StoreSettings } from '../types/store';
import { BrandLogo } from './BrandLogo';

interface AboutSectionProps {
  lang: Language;
  t: TranslationDictionary;
  settings: StoreSettings;
  onContactWhatsApp: () => void;
}

export function AboutSection({
  lang,
  t,
  settings,
  onContactWhatsApp,
}: AboutSectionProps) {
  const story = settings.aboutStory[lang]?.trim() || t.about.defaultStory;
  const address = settings.address[lang]?.trim() || t.about.locationLabel;

  return (
    <section
      id="about"
      className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#004B3A]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Authentic Shop Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-lg overflow-hidden border border-[#C9A34A]/45 bg-[#00352B] aspect-[4/3]">
              <img
                src={BOUTIQUE_TEAM_IMAGE}
                alt={t.brandName}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151719]/80 via-[#151719]/30 to-transparent p-4 flex items-center gap-3">
                <BrandLogo sizeClass="w-10 h-10" />
                <div>
                  <p className="font-display text-sm font-bold text-[#E4C878]">
                    {t.brandName}
                  </p>
                  <p className="text-xs text-[#F8F5EF]/85">{address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <BrandLogo sizeClass="w-16 h-16" />
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#004B3A]">
                  {t.about.eyebrow}
                </p>
                <div className="h-0.5 w-16 bg-[#C9A34A]" />
              </div>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#151719] text-balance">
              {t.about.title}
            </h2>

            <p className="text-base sm:text-lg text-[#151719]/80 leading-relaxed">
              {story}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#004B3A]">
                <MapPin className="w-4 h-4 text-[#C9A34A]" />
                <span>{address}</span>
              </div>

              <button
                type="button"
                onClick={onContactWhatsApp}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#004B3A] text-[#F8F5EF] hover:bg-[#00352B] text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#E4C878]" />
                <span>{t.about.orderCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
