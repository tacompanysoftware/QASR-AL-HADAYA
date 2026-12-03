import type { TranslationDictionary } from '../data/translations';

interface PresentationSectionProps {
  t: TranslationDictionary;
}

export function PresentationSection({ t }: PresentationSectionProps) {
  return (
    <section
      id="presentation"
      className="py-16 sm:py-20 bg-[#F8F5EF] border-b border-[#004B3A]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy & Craft Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#004B3A]">
                {t.presentation.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#151719] text-balance leading-snug">
                {t.presentation.title}
              </h2>
              <div className="h-0.5 w-16 bg-[#C9A34A]" />
              <p className="text-sm sm:text-base text-[#151719]/75 leading-relaxed">
                {t.presentation.subtitle}
              </p>
            </div>

            <div className="space-y-5 pt-2 border-t border-[#004B3A]/12">
              {t.presentation.points.map((point, index) => (
                <div key={point.title} className="flex items-start gap-4">
                  <span className="font-display text-lg font-bold text-[#C9A34A] tabular-nums shrink-0 pt-0.5">
                    0{index + 1}.
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#00352B]">
                      {point.title}
                    </h3>
                    <p className="text-sm text-[#151719]/75 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Authentic Gift Packaging Photography Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="sm:col-span-7 rounded-lg overflow-hidden border border-[#C9A34A]/40 bg-white aspect-[4/4]">
              <img
                src="/assets/aistudio/image_4ce1780c.png"
                alt={t.presentation.points[0]?.title ?? t.presentation.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:col-span-5 grid grid-rows-2 gap-4">
              <div className="rounded-lg overflow-hidden border border-[#004B3A]/15 bg-white">
                <img
                  src="/assets/aistudio/image_4c61921a.png"
                  alt={t.presentation.points[1]?.title ?? t.presentation.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-lg overflow-hidden border border-[#004B3A]/15 bg-white">
                <img
                  src="/assets/aistudio/image_b32458ce.png"
                  alt={t.presentation.points[2]?.title ?? t.presentation.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
