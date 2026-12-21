import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { MascotLogo } from './MascotLogo';
import { ColorStripe } from './BrandDecor';
import { SITE_CONFIG, type Lang, type PageId } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  lang: Lang;
}

export function Footer({ onNavigate, lang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111114] text-[#F8EBD8]">
      <ColorStripe />

      <div className="max-w-[1380px] mx-auto px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#F8EBD8]/12">
          {/* Brand Column with Prominent Original Mascot */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-4 group cursor-pointer text-left"
              aria-label="Back to Tacos El Primo Home"
            >
              <MascotLogo size="lg" className="group-hover:scale-[1.03]" />
              <div>
                <p className="font-display text-3xl text-[#FFF9F0] tracking-wide leading-none">
                  TACOS EL PRIMO
                </p>
                <p className="font-accent text-xl text-[#F2C735] tracking-[0.06em] mt-1">
                  100% AL CARBON
                </p>
              </div>
            </button>

            <p className="font-body text-[#F8EBD8]/75 text-sm leading-relaxed mt-6 max-w-sm">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-[#F8EBD8]/60 mt-3 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#F27824] shrink-0" />
              <span>{t.footer.locationReminder}</span>
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-accent text-xl text-[#F27824] tracking-[0.06em] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3 font-nav text-sm font-semibold">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-[#F8EBD8]/80 hover:text-[#F2C735] transition-colors cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="text-[#F8EBD8]/80 hover:text-[#F2C735] transition-colors cursor-pointer"
                >
                  {t.nav.menu}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('our-food')}
                  className="text-[#F8EBD8]/80 hover:text-[#F2C735] transition-colors cursor-pointer"
                >
                  {t.nav.ourFood}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('location')}
                  className="text-[#F8EBD8]/80 hover:text-[#F2C735] transition-colors cursor-pointer"
                >
                  {t.nav.location}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('location', 'enquiry-form')}
                  className="text-[#F8EBD8]/80 hover:text-[#F2C735] transition-colors cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Official Hours Column */}
          <div className="lg:col-span-3">
            <h3 className="font-accent text-xl text-[#F27824] tracking-[0.06em] mb-4">
              {t.footer.hoursTitle}
            </h3>
            <ul className="space-y-3 text-sm tabular-nums">
              {SITE_CONFIG.operatingSchedule.map((day) => (
                <li
                  key={day.id}
                  className="flex items-center justify-between gap-4 border-b border-[#F8EBD8]/10 pb-2"
                >
                  <span className="font-semibold text-[#FFF9F0]">
                    {lang === 'en' ? day.dayEn : day.dayEs}
                  </span>
                  <span className="text-[#F8EBD8]/80 whitespace-nowrap">{day.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="font-accent text-xl text-[#F27824] tracking-[0.06em] mb-4">
              {t.footer.connectTitle}
            </h3>
            <div className="space-y-3">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-4 py-3 bg-[#1B1A1E] hover:bg-[#C8322B] border border-[#F8EBD8]/12 rounded-sm transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-nav font-semibold text-[#FFF9F0]">
                  <Instagram className="w-4 h-4 text-[#F2C735] group-hover:text-[#FFF9F0]" />
                  <span>Instagram · {SITE_CONFIG.handle}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#F8EBD8]/70 group-hover:text-[#FFF9F0]" />
              </a>

              <a
                href={SITE_CONFIG.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-4 py-3 bg-[#1B1A1E] hover:bg-[#E52C91] border border-[#F8EBD8]/12 rounded-sm transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-nav font-semibold text-[#FFF9F0]">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#F2C735] group-hover:text-[#FFF9F0]" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
                  </svg>
                  <span>TikTok · {SITE_CONFIG.handle}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#F8EBD8]/70 group-hover:text-[#FFF9F0]" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8EBD8]/60">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. {t.footer.rights}
          </p>
          <p>
            {SITE_CONFIG.handle} · {SITE_CONFIG.tagline} · Food Truck
          </p>
        </div>
      </div>
    </footer>
  );
}
