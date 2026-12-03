import { OFFICIAL_LOGO_PATH } from '../data/catalog';

interface BrandLogoProps {
  sizeClass?: string;
  className?: string;
}

export function BrandLogo({
  sizeClass = 'w-12 h-12',
  className = '',
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-[#00352B] ring-1 ring-[#C9A34A]/50 shrink-0 overflow-hidden ${sizeClass} ${className}`}
    >
      <img
        src={OFFICIAL_LOGO_PATH}
        alt="QASR AL-HADAYA 18 NZ Official Logo"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain rounded-full"
      />
    </span>
  );
}
