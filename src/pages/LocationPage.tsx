import { ArrowUpRight, Clock, Instagram, MapPin } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { ColorStripe, StreetBannerDivider } from '../components/BrandDecor';
import { BRAND_ASSETS, SITE_CONFIG, type Lang } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';

interface LocationPageProps {
  lang: Lang;
}

export function LocationPage({ lang }: LocationPageProps) {
  const t = TRANSLATIONS[lang].location;

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative bg-[#111114] text-[#FFF9F0] pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={BRAND_ASSETS.foodTruckNight}
            alt="Tacos El Primo late-night food truck atmosphere"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/65 to-[#111114]/60" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10 reveal-hero">
          <p className="font-accent text-xl text-[#F2C735] tracking-[0.08em]">
            {t.heroEyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.6rem,5.8vw,4.9rem)] leading-[0.94] mt-2 max-w-3xl">
            {t.heroHeadline}
          </h1>
          <p className="font-body text-[#F8EBD8]/90 text-base sm:text-lg leading-relaxed mt-5 max-w-2xl">
            {t.heroSubtitle}
          </p>
        </div>
      </section>

      <ColorStripe />

      {/* 2. Live Location Centerpiece + Exact Operating Schedule */}
      <section className="bg-[#FAF3E7] py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Dynamic Story Location Card */}
          <div className="lg:col-span-7 bg-[#111114] text-[#FFF9F0] rounded-sm p-8 sm:p-12 flex flex-col justify-between reveal-section">
            <div>
              <p className="font-accent text-xl text-[#F2C735] tracking-[0.08em] inline-flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#F27824]" />
                <span>{t.liveEyebrow}</span>
              </p>

              <h2 className="font-display text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[0.95] mt-3 text-[#FFF9F0]">
                {SITE_CONFIG.liveLocation.mode === 'confirmed' && SITE_CONFIG.liveLocation.currentAddress
                  ? SITE_CONFIG.liveLocation.currentAddress
                  : t.liveHeadline}
              </h2>

              <p className="font-body text-[#F8EBD8]/88 text-base sm:text-lg leading-relaxed mt-5 max-w-xl">
                {t.liveBody}
              </p>

              <p className="text-xs text-[#F8EBD8]/65 mt-4 max-w-lg">
                {t.liveNotice}
              </p>
            </div>

            <div className="mt-10">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#F27824] hover:bg-[#F2C735] text-[#111114] font-nav font-extrabold text-sm tracking-[0.06em] px-8 py-4 rounded-sm transition-colors whitespace-nowrap"
              >
                <Instagram className="w-5 h-5" />
                <span>{t.liveCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Exact Weekly Schedule */}
          <div className="lg:col-span-5 bg-[#FFF9F0] border border-[#111114]/15 rounded-sm p-8 sm:p-10 flex flex-col justify-between reveal-section">
            <div>
              <p className="font-accent text-xl text-[#C8322B] tracking-[0.08em] inline-flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{t.hoursEyebrow}</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#111114] mt-2 leading-none">
                {t.hoursHeadline}
              </h2>

              <div className="mt-8 divide-y divide-[#111114]/12 border-y border-[#111114]/12 tabular-nums">
                {SITE_CONFIG.operatingSchedule.map((day) => (
                  <div key={day.id} className="py-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-2xl text-[#111114]">
                        {lang === 'en' ? day.dayEn : day.dayEs}
                      </p>
                      <p className="text-xs font-nav font-medium text-[#39834A] mt-0.5">
                        {lang === 'en' ? day.noteEn : day.noteEs}
                      </p>
                    </div>
                    <p className="font-nav font-extrabold text-base text-[#C8322B] whitespace-nowrap">
                      {day.hours}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-sm text-[#383536]">
                <p className="font-nav font-bold text-[#111114]">{t.hoursOtherDaysTitle}</p>
                <p className="mt-1 leading-relaxed">{t.hoursOtherDaysBody}</p>
              </div>
            </div>

            <p className="mt-8 pt-4 border-t border-[#111114]/10 font-accent text-xl text-[#F27824] tracking-[0.06em]">
              {t.hoursCta}
            </p>
          </div>
        </div>
      </section>

      <StreetBannerDivider bg="#FAF3E7" />

      {/* 3. Social Contact & General Enquiry Form */}
      <section id="enquiry-form" className="bg-[#FAF3E7] py-20 md:py-28 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Official Social Contact Only (No Invented Phone/Email/Address) */}
          <div className="lg:col-span-5 reveal-section">
            <p className="font-accent text-xl text-[#C8322B] tracking-[0.08em]">
              {t.contactEyebrow}
            </p>
            <h2 className="font-display text-[#111114] text-[clamp(2rem,4vw,3.3rem)] leading-[0.96] mt-2">
              {t.contactHeadline}
            </h2>
            <p className="font-body text-[#383536] text-base leading-relaxed mt-4">
              {t.contactBody}
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-5 bg-[#FFF9F0] hover:bg-[#111114] border border-[#111114]/15 rounded-sm transition-colors"
              >
                <div>
                  <p className="font-display text-2xl text-[#111114] group-hover:text-[#F2C735] transition-colors">
                    {t.igCardTitle}
                  </p>
                  <p className="text-xs font-nav font-semibold text-[#383536] group-hover:text-[#F8EBD8]/80 mt-1">
                    {t.igCardAction}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#C8322B] group-hover:text-[#F2C735]" />
              </a>

              <a
                href={SITE_CONFIG.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-5 bg-[#FFF9F0] hover:bg-[#111114] border border-[#111114]/15 rounded-sm transition-colors"
              >
                <div>
                  <p className="font-display text-2xl text-[#111114] group-hover:text-[#E52C91] transition-colors">
                    {t.tiktokCardTitle}
                  </p>
                  <p className="text-xs font-nav font-semibold text-[#383536] group-hover:text-[#F8EBD8]/80 mt-1">
                    {t.tiktokCardAction}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#E52C91]" />
              </a>
            </div>

            <p className="text-xs text-[#383536]/80 leading-relaxed mt-6">
              {t.noDirectContactNote}
            </p>
          </div>

          <div className="lg:col-span-7 reveal-section">
            <p className="font-accent text-xl text-[#F27824] tracking-[0.08em]">
              {t.formEyebrow}
            </p>
            <h2 className="font-display text-[#111114] text-3xl sm:text-4xl mt-1">
              {t.formHeadline}
            </h2>
            <p className="font-body text-sm text-[#383536] mt-2 mb-6">
              {t.formSubtitle}
            </p>

            <EnquiryForm lang={lang} />
          </div>
        </div>
      </section>
    </div>
  );
}
