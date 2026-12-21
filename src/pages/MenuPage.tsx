import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Info, Search, X } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { ColorStripe } from '../components/BrandDecor';
import { MENU_CATEGORIES, MENU_ENTRIES, type MenuCategoryId } from '../data/menuData';
import { BRAND_ASSETS, SITE_CONFIG, type Lang, type PageId } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';

interface MenuPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  lang: Lang;
}

export function MenuPage({ onNavigate, lang }: MenuPageProps) {
  const t = TRANSLATIONS[lang].menu;
  const tc = TRANSLATIONS[lang].common;
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [query, setQuery] = useState('');

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ENTRIES.filter((entry) => {
      const catMatch = activeCategory === 'all' || entry.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        entry.nameOriginal,
        entry.subtitleEn,
        entry.subtitleEs,
        entry.descriptionEn,
        entry.descriptionEs,
        entry.sourceNoteEn,
        entry.sourceNoteEs,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  return (
    <div>
      {/* 1. Menu Hero Header extending behind transparent navbar */}
      <section className="relative bg-[#111114] text-[#FFF9F0] pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={BRAND_ASSETS.streetTacos}
            alt="Vibrant spread of freshly prepared street tacos with limes and salsas"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/70 to-[#111114]/60" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10 reveal-hero">
          <p className="font-accent text-xl text-[#F2C735] tracking-[0.08em]">
            {t.heroEyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.6rem,5.8vw,4.7rem)] leading-[0.95] mt-2 max-w-3xl">
            {t.heroHeadline}
          </h1>
          <p className="font-body text-[#F8EBD8]/90 text-base sm:text-lg leading-relaxed mt-5 max-w-2xl">
            {t.heroSubtitle}
          </p>
        </div>
      </section>

      <ColorStripe />

      {/* 2. Verified Menu Integrity Notice */}
      <section className="bg-[#FAF3E7] pt-14 pb-4">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="bg-[#FFF9F0] border border-[#111114]/15 rounded-sm p-6 sm:p-8 flex flex-col sm:flex-row gap-4 items-start">
            <Info className="w-5 h-5 text-[#F27824] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-nav font-bold text-base text-[#111114]">
                {t.transparencyTitle}
              </h2>
              <p className="font-body text-sm text-[#383536] leading-relaxed mt-1.5 max-w-4xl">
                {t.transparencyBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Both Supplied Official Instagram Menu Posts */}
      <section id="official-posts" className="bg-[#FAF3E7] py-14 md:py-20 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="mb-10 reveal-section">
            <p className="font-accent text-xl text-[#C8322B] tracking-[0.08em]">
              {t.postsEyebrow}
            </p>
            <h2 className="font-display text-[#111114] text-[clamp(2rem,4vw,3.3rem)] leading-[0.98] mt-1">
              {t.postsHeadline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal-section">
            {SITE_CONFIG.suppliedMenuPosts.map((post) => (
              <div
                key={post.id}
                className="group bg-[#FFF9F0] border border-[#111114]/12 rounded-sm overflow-hidden flex flex-col"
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
                      {SITE_CONFIG.handle} · {post.code}
                    </p>
                    <h3 className="font-display text-3xl text-[#111114] mt-2">
                      {lang === 'en' ? post.labelEn : post.labelEs}
                    </h3>
                    <p className="font-body text-sm text-[#383536] leading-relaxed mt-3">
                      {lang === 'en' ? post.descriptionEn : post.descriptionEs}
                    </p>
                    <p className="text-xs text-[#383536]/65 mt-3">
                      {tc.supportingVisualNote}
                    </p>
                  </div>
                  <div className="mt-6">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#111114] hover:bg-[#C8322B] text-[#FFF9F0] font-nav font-bold text-xs tracking-[0.06em] px-5 py-3.5 rounded-sm transition-colors whitespace-nowrap"
                    >
                      <span>{t.postsOpenBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Menu Category Guide */}
      <section id="menu-catalog" className="bg-[#FFF9F0] py-16 md:py-24 border-t border-[#111114]/10 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          {/* Category Filters & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-[#111114]/12 mb-12">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Menu categories">
              {MENU_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2.5 text-xs font-nav font-bold tracking-[0.05em] rounded-sm transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                      active
                        ? 'bg-[#111114] text-[#F2C735]'
                        : 'bg-[#FAF3E7] text-[#383536] hover:bg-[#F8EBD8] hover:text-[#111114]'
                    }`}
                  >
                    {lang === 'en' ? cat.labelEn : cat.labelEs}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#383536]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2.5 bg-[#FAF3E7] border border-[#111114]/15 focus:border-[#F27824] rounded-sm text-sm text-[#111114] outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#383536]/60 hover:text-[#111114]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {filteredEntries.length === 0 ? (
            <div className="text-center py-16 bg-[#FAF3E7] border border-[#111114]/10 rounded-sm">
              <p className="font-body text-[#383536]">{t.emptyState}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
                className="mt-4 px-5 py-2.5 bg-[#111114] text-[#FFF9F0] font-nav font-bold text-xs rounded-sm cursor-pointer"
              >
                {t.clearSearch}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {filteredEntries.map((item) => (
                <article
                  key={item.id}
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-6 pb-10 border-b border-[#111114]/12 items-start"
                >
                  <div className="sm:col-span-5">
                    <MediaFrame
                      src={item.image}
                      alt={lang === 'en' ? item.imageAltEn : item.imageAltEs}
                      className="w-full aspect-[4/3] rounded-sm"
                      imgClassName="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <div className="sm:col-span-7 flex flex-col justify-between h-full">
                    <div>
                      <p className="text-xs font-nav font-semibold text-[#39834A]">
                        {lang === 'en' ? item.sourceNoteEn : item.sourceNoteEs}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#111114] mt-1 leading-tight">
                        {item.nameOriginal}
                      </h3>
                      <p className="font-accent text-lg text-[#C8322B] tracking-[0.04em] mt-1">
                        {lang === 'en' ? item.subtitleEn : item.subtitleEs}
                      </p>
                      <p className="font-body text-sm text-[#383536] leading-relaxed mt-3">
                        {lang === 'en' ? item.descriptionEn : item.descriptionEs}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 pt-3 border-t border-[#111114]/8">
                      <span className="font-nav font-bold text-sm text-[#111114] tabular-nums">
                        {lang === 'en' ? item.priceDisplayEn : item.priceDisplayEs}
                      </span>
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-nav font-bold text-[#C8322B] hover:text-[#111114] transition-colors whitespace-nowrap"
                      >
                        <span>{lang === 'en' ? 'Verify on Instagram' : 'Verificar en Instagram'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Closing CTA Band */}
      <section className="bg-[#C8322B] text-[#FFF9F0] py-16 md:py-20">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-none">
            {t.closingHeadline}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('location')}
            className="group inline-flex items-center justify-center gap-2.5 bg-[#111114] hover:bg-[#F2C735] text-[#FFF9F0] hover:text-[#111114] font-nav font-extrabold text-sm tracking-[0.06em] px-8 py-4 rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{t.closingCta}</span>
            <ArrowRight className="w-4 h-4 cta-arrow" />
          </button>
        </div>
      </section>
    </div>
  );
}
