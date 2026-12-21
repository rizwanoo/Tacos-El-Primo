import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { MascotLogo } from './MascotLogo';
import type { Lang, PageId } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, anchor?: string) => void;
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
}

export function Navbar({ currentPage, onNavigate, lang, onToggleLang }: NavbarProps) {
  const t = TRANSLATIONS[lang];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuDropdownOpen(false);
  }, [currentPage]);

  const isLightHeader = scrolled || mobileOpen;
  const textPrimary = isLightHeader ? 'text-[#111114]' : 'text-[#FFF9F0]';
  const textMuted = isLightHeader ? 'text-[#383536] hover:text-[#C8322B]' : 'text-[#FFF9F0]/90 hover:text-[#F2C735]';

  const handleLink = (page: PageId, anchor?: string) => {
    setMobileOpen(false);
    setMenuDropdownOpen(false);
    onNavigate(page, anchor);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'bg-[#FAF3E7]/95 backdrop-blur-md border-b border-[#111114]/10 shadow-[0_8px_28px_rgba(17,17,20,0.08)] py-2'
          : 'bg-transparent py-3 md:py-4'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Extra-Large Original Mascot Brand Emblem */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="flex items-center gap-3 shrink-0 group focus-visible:rounded-full"
          aria-label="Tacos El Primo Home"
        >
          <MascotLogo
            size={scrolled ? 'md' : 'lg'}
            className="group-hover:scale-[1.04]"
          />
          <span
            className={`hidden sm:block font-display text-xl lg:text-2xl tracking-wide whitespace-nowrap transition-colors ${textPrimary}`}
          >
            TACOS EL PRIMO
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8 font-nav text-[13px] font-semibold tracking-[0.06em]"
          aria-label="Primary Navigation"
        >
          <button
            type="button"
            onClick={() => handleLink('home')}
            className={`nav-link-underline whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              currentPage === 'home' ? 'active text-[#F27824]' : textMuted
            }`}
          >
            {t.nav.home}
          </button>

          {/* Hover dropdown with zero-gap pt-3 wrapper so submenu never closes prematurely */}
          <div
            className="relative"
            onMouseEnter={() => setMenuDropdownOpen(true)}
            onMouseLeave={() => setMenuDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleLink('menu')}
              aria-expanded={menuDropdownOpen}
              aria-haspopup="menu"
              className={`nav-link-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                currentPage === 'menu' ? 'active text-[#F27824]' : textMuted
              }`}
            >
              <span>{t.nav.menu}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  menuDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={`absolute left-0 top-full pt-3 w-60 transition-all duration-200 ${
                menuDropdownOpen
                  ? 'opacity-100 pointer-events-auto translate-y-0'
                  : 'opacity-0 pointer-events-none -translate-y-1'
              }`}
              role="menu"
            >
              <div className="bg-[#FFF9F0] border border-[#111114]/12 rounded-md shadow-[0_18px_40px_rgba(17,17,20,0.16)] overflow-hidden py-2">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleLink('menu')}
                  className="w-full text-left px-4 py-2.5 text-[13px] font-nav font-semibold text-[#111114] hover:bg-[#F8EBD8] hover:text-[#C8322B] transition-colors whitespace-nowrap"
                >
                  {t.nav.menuFull}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleLink('menu', 'official-posts')}
                  className="w-full text-left px-4 py-2.5 text-[13px] font-nav font-semibold text-[#111114] hover:bg-[#F8EBD8] hover:text-[#C8322B] transition-colors whitespace-nowrap"
                >
                  {t.nav.menuPosts}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleLink('menu', 'menu-catalog')}
                  className="w-full text-left px-4 py-2.5 text-[13px] font-nav font-semibold text-[#111114] hover:bg-[#F8EBD8] hover:text-[#C8322B] transition-colors whitespace-nowrap"
                >
                  {t.nav.menuSalsas}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleLink('our-food')}
            className={`nav-link-underline whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              currentPage === 'our-food' ? 'active text-[#F27824]' : textMuted
            }`}
          >
            {t.nav.ourFood}
          </button>

          <button
            type="button"
            onClick={() => handleLink('location')}
            className={`nav-link-underline whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              currentPage === 'location' ? 'active text-[#F27824]' : textMuted
            }`}
          >
            {t.nav.location}
          </button>

          <button
            type="button"
            onClick={() => handleLink('location', 'enquiry-form')}
            className={`nav-link-underline whitespace-nowrap shrink-0 cursor-pointer transition-colors ${textMuted}`}
          >
            {t.nav.contact}
          </button>
        </nav>

        {/* Zone 3: Language Switch + Primary CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <div
            className={`flex items-center text-[12px] font-nav font-bold tracking-wider rounded-sm border p-0.5 ${
              isLightHeader ? 'border-[#111114]/20 bg-[#FFF9F0]' : 'border-[#FFF9F0]/35 bg-[#111114]/45 backdrop-blur-sm'
            }`}
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 rounded-[2px] cursor-pointer transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#F27824] text-[#111114]'
                  : isLightHeader
                    ? 'text-[#383536] hover:text-[#111114]'
                    : 'text-[#FFF9F0]/80 hover:text-[#FFF9F0]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('es')}
              className={`px-2.5 py-1 rounded-[2px] cursor-pointer transition-colors whitespace-nowrap ${
                lang === 'es'
                  ? 'bg-[#F27824] text-[#111114]'
                  : isLightHeader
                    ? 'text-[#383536] hover:text-[#111114]'
                    : 'text-[#FFF9F0]/80 hover:text-[#FFF9F0]'
              }`}
            >
              ES
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleLink('menu')}
            className="group inline-flex items-center gap-2 bg-[#C8322B] hover:bg-[#F27824] text-[#FFF9F0] hover:text-[#111114] font-nav font-extrabold text-[12px] tracking-[0.08em] px-5 py-3 rounded-sm transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{t.nav.cta}</span>
            <ArrowRight className="w-4 h-4 cta-arrow" />
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLang(lang === 'en' ? 'es' : 'en')}
            className={`px-3 py-2 text-[12px] font-nav font-bold rounded-sm border min-h-[44px] whitespace-nowrap ${
              isLightHeader
                ? 'border-[#111114]/20 text-[#111114] bg-[#FFF9F0]'
                : 'border-[#FFF9F0]/40 text-[#FFF9F0] bg-[#111114]/50 backdrop-blur-sm'
            }`}
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`p-2.5 rounded-sm min-w-[44px] min-h-[44px] flex items-center justify-center ${
              isLightHeader ? 'text-[#111114]' : 'text-[#FFF9F0] bg-[#111114]/45 backdrop-blur-sm'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF3E7] border-t border-[#111114]/10 px-6 py-6 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {(
              [
                { id: 'home', label: t.nav.home },
                { id: 'menu', label: t.nav.menu },
                { id: 'our-food', label: t.nav.ourFood },
                { id: 'location', label: t.nav.location },
              ] as { id: PageId; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className={`text-left font-display text-2xl py-3 border-b border-[#111114]/10 transition-colors min-h-[44px] ${
                  currentPage === item.id ? 'text-[#C8322B]' : 'text-[#111114] hover:text-[#F27824]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLink('location', 'enquiry-form')}
              className="text-left font-display text-2xl py-3 border-b border-[#111114]/10 text-[#111114] hover:text-[#F27824] min-h-[44px]"
            >
              {t.nav.contact}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => handleLink('menu')}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#C8322B] text-[#FFF9F0] font-nav font-extrabold text-sm tracking-[0.08em] py-4 rounded-sm min-h-[48px]"
          >
            <span>{t.nav.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
