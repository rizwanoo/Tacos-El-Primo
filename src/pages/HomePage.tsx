import { ArrowRight, ArrowUpRight, Clock, Flame, Instagram, MapPin } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { FlavorMarquee, StreetBannerDivider } from '../components/BrandDecor';
import { BRAND_ASSETS, SITE_CONFIG, type Lang, type PageId } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';

interface HomePageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  lang: Lang;
}

export function HomePage({ onNavigate, lang }: HomePageProps) {
  const t = TRANSLATIONS[lang].home;
  const tc = TRANSLATIONS[lang].common;

  return (
    <div>
      {/* 1. Full-Width Cinematic Hero Extending Behind Transparent Navbar */}
      <section className="relative min-h-[92vh] lg:min-h-[96vh] flex items-center bg-[#111114] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={BRAND_ASSETS.heroTacos}
            alt="Sizzling Mexican street tacos al carbón over glowing charcoal embers"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right md:object-center"
          />
          {/* Measured editorial scrim preserving vibrant bright food photography */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#111114]/90 via-[#111114]/55 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#111114]/70 via-transparent to-[#111114]/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 lg:px-10 pt-36 pb-20 md:pt-44 md:pb-24">
          <div className="max-w-2xl reveal-hero">
            <p className="font-nav text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#F2C735] mb-5">
              {t.heroEyebrow}
            </p>

            <h1 className="font-display text-[#FFF9F0] leading-[0.94] tracking-[0.015em] text-[clamp(2.85rem,6.6vw,5.4rem)]">
              <span className="block">{t.heroLine1}</span>
              <span className="block">{t.heroLine2}</span>
              <span className="block text-[#F27824]">{t.heroLine3}</span>
            </h1>

            <p className="font-body text-[#F8EBD8]/92 text-base sm:text-lg leading-relaxed mt-6 max-w-xl">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-9">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="group inline-flex items-center gap-2.5 bg-[#F27824] hover:bg-[#F2C735] text-[#111114] font-nav font-extrabold text-sm tracking-[0.06em] px-7 py-4 rounded-sm transition-colors cursor-pointer whitespace-nowrap min-h-[50px]"
              >
                <span>{t.heroCtaPrimary}</span>
                <ArrowRight className="w-4 h-4 cta-arrow" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="group inline-flex items-center gap-2.5 bg-[#111114]/60 hover:bg-[#FFF9F0] text-[#FFF9F0] hover:text-[#111114] border border-[#FFF9F0]/45 font-nav font-bold text-sm tracking-[0.06em] px-7 py-4 rounded-sm backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap min-h-[50px]"
              >
                <span>{t.heroCtaSecondary}</span>
                <ArrowRight className="w-4 h-4 cta-arrow" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-nav font-medium text-[#F8EBD8]/85 tabular-nums">
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F2C735]" />
                <span>{lang === 'en' ? 'Fri–Sat 6:30 PM – 3:00 AM' : 'Vie–Sáb 6:30 PM – 3:00 AM'}</span>
              </span>
              <span aria-hidden="true" className="text-[#F27824]">·</span>
              <span>{lang === 'en' ? 'Sun 6:30 PM – 12:00 AM' : 'Dom 6:30 PM – 12:00 AM'}</span>
              <span aria-hidden="true" className="text-[#F27824]">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#F2C735]">
                <MapPin className="w-4 h-4" />
                <span>
                  {lang === 'en'
                    ? SITE_CONFIG.liveLocation.headlineEn
                    : SITE_CONFIG.liveLocation.headlineEs}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Vibrant Verified Brand Ribbon */}
      <FlavorMarquee />

      {/* 2. Brand Introduction & 100% Al Carbón Editorial Split */}
      <section className="bg-[#FAF3E7] py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center reveal-section">
              <p className="font-accent text-xl text-[#C8322B] tracking-[0.08em]">
                {t.introEyebrow}
              </p>
              <h2 className="font-display text-[#111114] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.98] mt-3">
                {t.introHeadline}
              </h2>
              <p className="font-body text-[#383536] text-base sm:text-lg leading-relaxed mt-6 max-w-xl">
                {t.introBody}
              </p>

              <div className="mt-8 pt-8 border-t border-[#111114]/12 grid grid-cols-3 gap-6 max-w-lg tabular-nums">
                <div>
                  <p className="font-display text-3xl sm:text-4xl text-[#C8322B]">
                    {SITE_CONFIG.instagramStats.posts}
                  </p>
                  <p className="text-xs font-nav font-semibold text-[#383536] mt-1">
                    {tc.posts}
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl text-[#111114]">
                    {SITE_CONFIG.instagramStats.followers}
                  </p>
                  <p className="text-xs font-nav font-semibold text-[#383536] mt-1">
                    {tc.followers}
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl text-[#111114]">
                    {SITE_CONFIG.instagramStats.following}
                  </p>
                  <p className="text-xs font-nav font-semibold text-[#383536] mt-1">
                    {tc.following}
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="group inline-flex items-center gap-2.5 bg-[#111114] hover:bg-[#C8322B] text-[#FFF9F0] font-nav font-extrabold text-sm tracking-[0.06em] px-7 py-4 rounded-sm transition-colors cursor-pointer"
                >
                  <span>{t.introCta}</span>
                  <ArrowRight className="w-4 h-4 cta-arrow" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 reveal-section">
              <div className="group h-full flex flex-col">
                <MediaFrame
                  src={BRAND_ASSETS.tacoPrepHands}
                  alt="Supporting editorial image of fresh lime squeezed over street tacos prepared at the grill counter"
                  className="w-full aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-sm"
                  imgClassName="w-full h-full object-cover img-zoom"
                />
                <p className="text-xs text-[#383536]/75 mt-3">{tc.supportingVisualNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StreetBannerDivider bg="#FAF3E7" />

      {/* 3. Dramatic 100% Al Carbón Charcoal Grilling Moment */}
      <section className="bg-[#111114] text-[#F8EBD8] py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 reveal-section">
              <div className="group">
                <MediaFrame
                  src={BRAND_ASSETS.charcoalGrill}
                  alt="Seasoned beef searing over glowing red hardwood charcoal flames"
                  className="w-full aspect-[16/10] rounded-sm"
                  imgClassName="w-full h-full object-cover img-zoom"
                />
              </div>
            </div>

            <div className="lg:col-span-5 reveal-section">
              <p className="font-accent text-xl text-[#F2C735] tracking-[0.08em] inline-flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#F27824]" />
                <span>{t.carbonEyebrow}</span>
              </p>
              <h2 className="font-display text-[#FFF9F0] text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[0.96] mt-3">
                {t.carbonHeadline}
              </h2>
              <p className="font-body text-[#F8EBD8]/82 text-base leading-relaxed mt-6">
                {t.carbonBody}
              </p>

              <button
                type="button"
                onClick={() => onNavigate('our-food')}
                className="group mt-8 inline-flex items-center gap-2.5 bg-[#F27824] hover:bg-[#F2C735] text-[#111114] font-nav font-extrabold text-sm tracking-[0.06em] px-7 py-4 rounded-sm transition-colors cursor-pointer"
              >
                <span>{t.carbonCta}</span>
                <ArrowRight className="w-4 h-4 cta-arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Official Menu Posts Highlight (Zero Invented Dishes/Prices) */}
      <section className="bg-[#FFF9F0] py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal-section">
            <div className="max-w-2xl">
              <p className="font-accent text-xl text-[#C8322B] tracking-[0.08em]">
                {t.menuSectionEyebrow}
              </p>
              <h2 className="font-display text-[#111114] text-[clamp(2.3rem,4.5vw,3.75rem)] leading-[0.96] mt-2">
                {t.menuSectionHeadline}
              </h2>
              <p className="font-body text-[#383536] text-base mt-4">
                {t.menuSectionBody}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="group inline-flex items-center gap-2 font-nav font-extrabold text-sm tracking-[0.06em] text-[#C8322B] hover:text-[#111114] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>{t.menuSectionCta}</span>
              <ArrowRight className="w-4 h-4 cta-arrow" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal-section">
            {SITE_CONFIG.suppliedMenuPosts.map((post) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-[#FAF3E7] border border-[#111114]/12 rounded-sm overflow-hidden hover:border-[#F27824] transition-colors"
              >
                <MediaFrame
                  src={post.previewImage}
                  alt={lang === 'en' ? post.altEn : post.altEs}
                  className="w-full aspect-[16/10]"
                  imgClassName="w-full h-full object-cover img-zoom"
                />
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-nav font-semibold text-[#C8322B]">
                      Instagram Carousel · {post.code}
                    </p>
                    <h3 className="font-display text-3xl text-[#111114] mt-2">
                      {lang === 'en' ? post.labelEn : post.labelEs}
                    </h3>
                    <p className="font-body text-sm text-[#383536] leading-relaxed mt-3">
                      {lang === 'en' ? post.descriptionEn : post.descriptionEs}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#111114]/10 flex items-center justify-between text-sm font-nav font-bold text-[#111114] group-hover:text-[#C8322B] transition-colors">
                    <span>{TRANSLATIONS[lang].menu.postsOpenBtn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Food-Truck Experience & Live Location / Hours */}
      <section className="relative bg-[#111114] text-[#FFF9F0] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[560px]">
            <MediaFrame
              src={BRAND_ASSETS.foodTruckNight}
              alt="Late-night Mexican taco food truck glowing under warm string lights with rising smoke"
              className="w-full h-full absolute inset-0"
              imgClassName="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-center bg-[#111114]">
            <p className="font-accent text-xl text-[#F2C735] tracking-[0.08em]">
              {t.truckEyebrow}
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.96] mt-2">
              {t.truckHeadline}
            </h2>
            <p className="font-body text-[#F8EBD8]/82 text-base leading-relaxed mt-5 max-w-lg">
              {t.truckBody}
            </p>

            {/* Exact Operating Schedule */}
            <div className="mt-8 pt-6 border-t border-[#F8EBD8]/15 space-y-3 tabular-nums max-w-md">
              {SITE_CONFIG.operatingSchedule.map((day) => (
                <div key={day.id} className="flex items-center justify-between text-sm sm:text-base">
                  <span className="font-nav font-bold text-[#FFF9F0]">
                    {lang === 'en' ? day.dayEn : day.dayEs}
                  </span>
                  <span className="text-[#F2C735] font-semibold">{day.hours}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-[#C8322B] hover:bg-[#F27824] text-[#FFF9F0] hover:text-[#111114] font-nav font-extrabold text-sm tracking-[0.06em] px-6 py-4 rounded-sm transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" />
                <span>{t.locationBannerCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="group inline-flex items-center gap-2 border border-[#F8EBD8]/35 hover:border-[#F2C735] text-[#FFF9F0] hover:text-[#F2C735] font-nav font-bold text-sm tracking-[0.06em] px-6 py-4 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.truckCta}</span>
                <ArrowRight className="w-4 h-4 cta-arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Live Location & Social Community Band */}
      <section className="bg-[#FAF3E7] py-20 md:py-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="bg-[#FFF9F0] border border-[#111114]/12 rounded-sm p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center reveal-section">
            <div className="lg:col-span-7">
              <p className="font-accent text-xl text-[#E52C91] tracking-[0.08em]">
                {t.socialEyebrow}
              </p>
              <h2 className="font-display text-[#111114] text-[clamp(2rem,4vw,3.2rem)] leading-[0.98] mt-2">
                {t.socialHeadline}
              </h2>
              <p className="font-body text-[#383536] text-base leading-relaxed mt-4 max-w-xl">
                {t.socialBody}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between px-6 py-4 bg-[#111114] hover:bg-[#C8322B] text-[#FFF9F0] rounded-sm font-nav font-bold text-sm transition-colors"
              >
                <span>{tc.followIg} · {SITE_CONFIG.handle}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between px-6 py-4 bg-[#FAF3E7] hover:bg-[#E52C91] text-[#111114] hover:text-[#FFF9F0] border border-[#111114]/20 rounded-sm font-nav font-bold text-sm transition-colors"
              >
                <span>{tc.followTikTok} · {SITE_CONFIG.handle}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
