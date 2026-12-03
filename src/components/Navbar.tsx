import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../types/store';
import type { TranslationDictionary } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  onShopClick: () => void;
}

const LANGUAGES: { code: Language; label: string; ariaLabel: string }[] = [
  { code: 'ar', label: 'AR', ariaLabel: 'العربية' },
  { code: 'fr', label: 'FR', ariaLabel: 'Français' },
  { code: 'en', label: 'EN', ariaLabel: 'English' },
];

export function Navbar({ lang, onChangeLanguage, t, onShopClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#collections', label: t.nav.collections },
    { href: '#occasions', label: t.nav.occasions },
    { href: '#about', label: t.nav.about },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#00352B]/95 backdrop-blur-md border-b border-[#C9A34A]/25">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#home"
          className="inline-flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C878] rounded-md py-1"
        >
          <BrandLogo sizeClass="w-10 h-10 sm:w-12 sm:h-12" />
          <span className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#E4C878] whitespace-nowrap">
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#F8F5EF]/90"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C9A34A] hover:text-[#E4C878] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C878] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Shop Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-md border border-[#C9A34A]/35 bg-[#004B3A]/70 p-0.5"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLanguage(item.code)}
                  aria-label={item.ariaLabel}
                  aria-pressed={active}
                  className={`px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C878] ${
                    active
                      ? 'bg-[#C9A34A] text-[#151719]'
                      : 'text-[#F8F5EF]/80 hover:text-[#E4C878]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onShopClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md bg-[#C9A34A] text-[#151719] hover:bg-[#E4C878] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F5EF]"
          >
            {t.nav.shopGifts}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#C9A34A]/35 text-[#E4C878] hover:bg-[#004B3A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C878]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#00352B] border-t border-[#C9A34A]/25 px-4 py-5 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-[#C9A34A]/20">
            <BrandLogo sizeClass="w-11 h-11" />
            <div>
              <p className="font-display text-base font-semibold text-[#E4C878]">
                {t.brandName}
              </p>
              <p className="text-xs text-[#F8F5EF]/75">{t.locationBadge}</p>
            </div>
          </div>

          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="px-3 py-3 text-sm font-medium text-[#F8F5EF]/90 hover:text-[#E4C878] hover:bg-[#004B3A]/70 rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onShopClick();
            }}
            className="w-full py-3 px-4 rounded-md bg-[#C9A34A] text-[#151719] text-sm font-semibold hover:bg-[#E4C878] transition-colors cursor-pointer"
          >
            {t.nav.shopGifts}
          </button>
        </div>
      )}
    </header>
  );
}
