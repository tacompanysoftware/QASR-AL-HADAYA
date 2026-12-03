import { Instagram, Facebook, MapPin, MessageCircle, SlidersHorizontal } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';
import type { Language, StoreSettings } from '../types/store';
import { sanitizePhoneForWhatsApp } from '../utils/storeLogic';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  t: TranslationDictionary;
  settings: StoreSettings;
  onOpenOrderModal: () => void;
  onOpenSettings: () => void;
}

export function Footer({
  lang,
  t,
  settings,
  onOpenOrderModal,
  onOpenSettings,
}: FooterProps) {
  const cleanPhone = sanitizePhoneForWhatsApp(settings.whatsappNumber);
  const address = settings.address[lang]?.trim() || t.footer.locationValue;

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#collections', label: t.nav.collections },
    { href: '#occasions', label: t.nav.occasions },
    { href: '#about', label: t.nav.about },
    { href: '#gallery', label: t.nav.gallery },
  ];

  return (
    <footer
      id="contact"
      className="bg-[#00352B] text-[#F8F5EF] border-t border-[#C9A34A]/35"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C9A34A]/20">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo sizeClass="w-14 h-14" />
              <div>
                <p className="font-display text-lg font-bold text-[#E4C878]">
                  {t.brandName}
                </p>
                <p className="text-xs text-[#F8F5EF]/75">{t.brandSubtitle}</p>
              </div>
            </div>
            <p className="text-sm text-[#F8F5EF]/80 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#E4C878]">
              {t.footer.navigationHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F5EF]/80 hover:text-[#E4C878] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#E4C878]">
              {t.footer.contactHeading}
            </h3>
            <div className="space-y-2.5 text-sm text-[#F8F5EF]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A34A] shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#C9A34A] shrink-0" />
                {cleanPhone ? (
                  <a
                    href={`https://wa.me/${cleanPhone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E4C878] transition-colors tabular-nums"
                    dir="ltr"
                  >
                    {settings.whatsappNumber}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenSettings}
                    className="text-xs text-[#E4C878] underline underline-offset-4 hover:text-[#F8F5EF] cursor-pointer"
                  >
                    {t.footer.whatsappNotSet}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Social & Quick Actions Column */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#E4C878]">
              {t.footer.socialHeading}
            </h3>
            <div className="space-y-2.5 text-sm">
              {settings.instagramHandle.trim() ? (
                <a
                  href={
                    settings.instagramHandle.startsWith('http')
                      ? settings.instagramHandle
                      : `https://instagram.com/${settings.instagramHandle.replace(/^@/, '')}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#F8F5EF]/85 hover:text-[#E4C878] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C9A34A]" />
                  <span>{t.footer.instagramLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="flex items-center gap-2 text-[#F8F5EF]/60 hover:text-[#E4C878] transition-colors cursor-pointer"
                >
                  <Instagram className="w-4 h-4 text-[#C9A34A]/70" />
                  <span>{t.footer.instagramLabel}</span>
                </button>
              )}

              {settings.facebookPage.trim() ? (
                <a
                  href={
                    settings.facebookPage.startsWith('http')
                      ? settings.facebookPage
                      : `https://facebook.com/${settings.facebookPage}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#F8F5EF]/85 hover:text-[#E4C878] transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[#C9A34A]" />
                  <span>{t.footer.facebookLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="flex items-center gap-2 text-[#F8F5EF]/60 hover:text-[#E4C878] transition-colors cursor-pointer"
                >
                  <Facebook className="w-4 h-4 text-[#C9A34A]/70" />
                  <span>{t.footer.facebookLabel}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenOrderModal}
                className="flex items-center gap-2 text-[#E4C878] hover:text-[#F8F5EF] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#C9A34A]" />
                <span>{t.footer.whatsappLabel}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F5EF]/70">
          <p>{t.footer.copyright}</p>

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 text-[#E4C878]/90 hover:text-[#E4C878] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{t.settingsModal.openButton}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
