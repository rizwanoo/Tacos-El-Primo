export function ColorStripe({ className = '' }: { className?: string }) {
  return <div className={`primo-stripe w-full ${className}`} aria-hidden="true" />;
}

/**
 * Subtle geometric Mexican street-banner inspired border band (inline SVG),
 * using the exact signature colors from the original El Primo emblem.
 */
export function StreetBannerDivider({ bg = '#FAF3E7' }: { bg?: string }) {
  return (
    <div className="w-full overflow-hidden leading-none select-none" style={{ backgroundColor: bg }} aria-hidden="true">
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="w-full h-5 md:h-6 block"
      >
        <path
          d="M0 0 H1200 V10 L1170 26 L1140 10 L1110 26 L1080 10 L1050 26 L1020 10 L990 26 L960 10 L930 26 L900 10 L870 26 L840 10 L810 26 L780 10 L750 26 L720 10 L690 26 L660 10 L630 26 L600 10 L570 26 L540 10 L510 26 L480 10 L450 26 L420 10 L390 26 L360 10 L330 26 L300 10 L270 26 L240 10 L210 26 L180 10 L150 26 L120 10 L90 26 L60 10 L30 26 L0 10 Z"
          fill="#111114"
        />
        <rect x="0" y="0" width="1200" height="4" fill="#F27824" />
        <rect x="0" y="4" width="400" height="2" fill="#F2C735" />
        <rect x="400" y="4" width="400" height="2" fill="#C8322B" />
        <rect x="800" y="4" width="400" height="2" fill="#E52C91" />
      </svg>
    </div>
  );
}

/**
 * Culture ticker strip — strictly verified brand phrases only (no fake telemetry or promos).
 */
export function FlavorMarquee() {
  const phrases = [
    'TACOS EL PRIMO',
    '100% AL CARBON',
    'FRIDAY & SATURDAY 6:30 PM – 3:00 AM',
    'SUNDAY 6:30 PM – 12:00 AM',
    'CHECK STORY FOR LOCATION',
    '@TACOSELPRIMO_01',
  ];

  const renderGroup = (keyPrefix: string) => (
    <div className="flex items-center shrink-0">
      {phrases.map((phrase, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className="flex items-center font-accent text-xl md:text-2xl tracking-[0.08em] text-[#111114] px-6 whitespace-nowrap"
        >
          <span>{phrase}</span>
          <span
            className="inline-block w-2 h-2 rotate-45 bg-[#C8322B] ml-12"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="w-full overflow-hidden bg-[#F2C735] border-y border-[#111114]/15 py-3 select-none"
      aria-label="Tacos El Primo brand highlights"
    >
      <div className="animate-primo-marquee">
        {renderGroup('a')}
        {renderGroup('b')}
      </div>
    </div>
  );
}
