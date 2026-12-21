import { useState } from 'react';
import { BRAND_ASSETS } from '../data/siteConfig';

interface MascotLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showRing?: boolean;
}

const SIZE_MAP = {
  sm: 'w-12 h-12 p-[2.5px]',
  md: 'w-16 h-16 md:w-[74px] md:h-[74px] p-[3px]',
  lg: 'w-20 h-20 md:w-24 md:h-24 p-[3.5px]',
  xl: 'w-32 h-32 md:w-44 md:h-44 p-[5px]',
};

/**
 * Displays the ORIGINAL downloaded Tacos El Primo cartoon mascot logo
 * without distorting, cropping, or replacing the artwork, framed inside the
 * brand's circular fiery-orange, golden-yellow, and magenta outer emblem ring.
 */
export function MascotLogo({ size = 'md', className = '', showRing = true }: MascotLogoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative rounded-full shrink-0 aspect-square transition-transform duration-200 ${
        showRing ? 'primo-emblem-ring shadow-[0_6px_24px_rgba(242,120,36,0.32)]' : 'bg-[#111114]'
      } ${SIZE_MAP[size]} ${className}`}
    >
      <div className="w-full h-full rounded-full bg-[#000000] overflow-hidden flex items-center justify-center p-[6%]">
        {failed ? (
          <span className="font-display text-center text-[#F27824] leading-none text-xs">
            EL PRIMO
          </span>
        ) : (
          <img
            src={BRAND_ASSETS.logoOriginal}
            alt="Tacos El Primo original cartoon mascot emblem"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-contain rounded-full select-none"
          />
        )}
      </div>
    </div>
  );
}
