import { ArrowRight, Flame, MapPin, Clock } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { MascotLogo } from '../components/MascotLogo';
import { ColorStripe, StreetBannerDivider } from '../components/BrandDecor';
import { BRAND_ASSETS, SITE_CONFIG, type Lang, type PageId } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';

interface OurFoodPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  lang: Lang;
}

export function OurFoodPage({ onNavigate, lang }: OurFoodPageProps) {
  const t = TRANSLATIONS[lang].ourFood;
  const tc = TRANSLATIONS[lang].common;

  const galleryItems = [
    {
      src: BRAND_ASSETS.charcoalGrill,
      captionEn: '100% Al Carbón — real charcoal fire and smoke',
      captionEs: '100% Al Carbón — fuego real de carbón y humo',
    },
    {
      src: BRAND_ASSETS.tacoPrepHands,
      captionEn: 'Fresh lime & counter-side preparation',
      captionEs: 'Limón fresco y preparación al momento',
    },
    {
      src: BRAND_ASSETS.freshIngredients,
      captionEn: 'Traditional Mexican salsa ingredients',
      captionEs: 'Ingredientes tradicionales para salsa mexicana',
    },
    {
      src: BRAND_ASSETS.streetTacos,
      captionEn: 'Street-food plating inspiration',
      captionEs: 'Inspiración visual de comida callejera',
    },
  ];

  return (
    <div>
      {/* 1. Dramatic Hero */}
      <section className="relative bg-[#111114] text-[#FFF9F0] pt-36 pb-24 md:pt-44 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={BRAND_ASSETS.charcoalGrill}
            alt="Charcoal-grilled meat over glowing fiery orange hardwood embers"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/55 to-[#111114]/55" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10 reveal-hero">
          <p className="font-accent text-xl text-[#F2C735] tracking-[0.08em]">
            {t.heroEyebrow}
          </p>
          <h1 className="font-display text-[clamp(3rem,7.2vw,6rem)] leading-[0.92] mt-2 text-[#FFF9F0]">
            {t.heroHeadline}
          </h1>
          <p className="font-body text-[#F8EBD8]/92 text-base sm:text-lg leading-relaxed mt-6 max-w-2xl">
            {t.heroSubtitle}
          </p>
        </div>
      </section>

      <ColorStripe />

      {/* 2. Fire, Smoke & Street-Food Soul */}
      <section className="bg-[#FAF3E7] py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 reveal-section">
              <p className="font-accent text-xl text-[#C8322B] tracking-[0.08em]">
                {t.fireEyebrow}
              </p>
              <h2 className="font-display text-[#111114] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.96] mt-2">
                {t.fireHeadline}
              </h2>
              <p className="font-body text-[#383536] text-base leading-relaxed mt-6">
                {t.fireBody}
              </p>
              <p className="text-xs text-[#383536]/70 mt-4">
                {tc.supportingVisualNote}
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#111114]/12 border-y border-[#111114]/12 reveal-section">
              <div className="py-7 flex items-start gap-5">
                <Flame className="w-6 h-6 text-[#F27824] shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-2xl text-[#111114]">{t.firePoint1Title}</h3>
                  <p className="font-body text-sm sm:text-base text-[#383536] mt-2">
                    {t.firePoint1Body}
                  </p>
                </div>
              </div>

              <div className="py-7 flex items-start gap-5">
                <MapPin className="w-6 h-6 text-[#C8322B] shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-2xl text-[#111114]">{t.firePoint2Title}</h3>
                  <p className="font-body text-sm sm:text-base text-[#383536] mt-2">
                    {t.firePoint2Body}
                  </p>
                </div>
              </div>

              <div className="py-7 flex items-start gap-5">
                <Clock className="w-6 h-6 text-[#39834A] shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-2xl text-[#111114]">{t.firePoint3Title}</h3>
                  <p className="font-body text-sm sm:text-base text-[#383536] mt-2">
                    {t.firePoint3Body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StreetBannerDivider bg="#FAF3E7" />

      {/* 3. Editorial Visual Strip (Horizontal Scroll on Small, Balanced Grid on Desktop) */}
      <section className="bg-[#111114] text-[#FFF9F0] py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="mb-12 reveal-section">
            <p className="font-accent text-xl text-[#F2C735] tracking-[0.08em]">
              {t.galleryEyebrow}
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.96] mt-2">
              {t.galleryHeadline}
            </h2>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory reveal-section">
            {galleryItems.map((item, idx) => (
              <figure key={idx} className="group shrink-0 w-[82vw] sm:w-[46vw] md:w-auto snap-start">
                <MediaFrame
                  src={item.src}
                  alt={lang === 'en' ? item.captionEn : item.captionEs}
                  className="w-full aspect-[4/3] rounded-sm"
                  imgClassName="w-full h-full object-cover img-zoom"
                />
                <figcaption className="text-xs font-nav font-medium text-[#F8EBD8]/75 mt-3">
                  {lang === 'en' ? item.captionEn : item.captionEs}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Food Truck Experience Split */}
      <section className="bg-[#FFF9F0] py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center reveal-section">
            <div className="lg:col-span-7">
              <MediaFrame
                src={BRAND_ASSETS.foodTruckNight}
                alt="Late-night food truck open under glowing string lights"
                className="w-full aspect-[16/10] rounded-sm"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="font-accent text-xl text-[#C8322B] tracking-[0.08em]">
                {t.truckEyebrow}
              </p>
              <h2 className="font-display text-[#111114] text-[clamp(2rem,4vw,3.3rem)] leading-[0.96] mt-2">
                {t.truckHeadline}
              </h2>
              <p className="font-body text-[#383536] text-base leading-relaxed mt-5">
                {t.truckBody}
              </p>
              <p className="text-xs font-nav font-semibold text-[#C8322B] mt-5">
                {SITE_CONFIG.handle} ·{' '}
                {lang === 'en'
                  ? SITE_CONFIG.liveLocation.headlineEn
                  : SITE_CONFIG.liveLocation.headlineEs}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Original Mascot Brand Heritage Spotlight */}
      <section className="bg-[#FAF3E7] py-20 md:py-28 border-t border-[#111114]/10">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center reveal-section">
            <div className="lg:col-span-5 flex justify-center">
              <MascotLogo size="xl" />
            </div>
            <div className="lg:col-span-7">
              <p className="font-accent text-xl text-[#E52C91] tracking-[0.08em]">
                {t.mascotEyebrow}
              </p>
              <h2 className="font-display text-[#111114] text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[0.96] mt-2">
                {t.mascotHeadline}
              </h2>
              <p className="font-body text-[#383536] text-base leading-relaxed mt-5 max-w-2xl">
                {t.mascotBody}
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="group inline-flex items-center gap-2 bg-[#111114] hover:bg-[#F27824] text-[#FFF9F0] hover:text-[#111114] font-nav font-extrabold text-sm tracking-[0.06em] px-7 py-4 rounded-sm transition-colors cursor-pointer"
                >
                  <span>{t.mascotCta1}</span>
                  <ArrowRight className="w-4 h-4 cta-arrow" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('location')}
                  className="group inline-flex items-center gap-2 bg-[#C8322B] hover:bg-[#111114] text-[#FFF9F0] font-nav font-extrabold text-sm tracking-[0.06em] px-7 py-4 rounded-sm transition-colors cursor-pointer"
                >
                  <span>{t.mascotCta2}</span>
                  <ArrowRight className="w-4 h-4 cta-arrow" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
