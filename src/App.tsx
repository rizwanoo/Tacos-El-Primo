import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OurFoodPage } from './pages/OurFoodPage';
import { LocationPage } from './pages/LocationPage';
import { PAGE_META, type Lang, type PageId } from './data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

const VALID_PAGES: PageId[] = ['home', 'menu', 'our-food', 'location'];

function parseHashPage(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').split('#')[0].split('?')[0] as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

export default function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window === 'undefined') return 'home';
    return parseHashPage();
  });

  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem('tep_lang');
    return saved === 'es' ? 'es' : 'en';
  });

  const handleToggleLang = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('tep_lang', nextLang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    document.documentElement.lang = nextLang;
  }, []);

  const handleNavigate = useCallback((page: PageId, anchor?: string) => {
    setCurrentPage(page);
    try {
      window.location.hash = page;
    } catch {
      // Ignore hash restrictions if any
    }

    if (anchor) {
      window.setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashPage();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO page title, OpenGraph, Twitter Cards, and canonical URL per route
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    const originUrl = window.location.origin + window.location.pathname;
    document.title = meta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[property="og:url"]', originUrl);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', originUrl);
  }, [currentPage]);

  // GSAP entrance & scroll-triggered animations (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !mainRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.reveal-hero', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => {
      ctx.revert();
    };
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF3E7] text-[#111114]">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        lang={lang}
        onToggleLang={handleToggleLang}
      />

      <main ref={mainRef} className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} lang={lang} />}
        {currentPage === 'menu' && <MenuPage onNavigate={handleNavigate} lang={lang} />}
        {currentPage === 'our-food' && <OurFoodPage onNavigate={handleNavigate} lang={lang} />}
        {currentPage === 'location' && <LocationPage lang={lang} />}
      </main>

      <Footer onNavigate={handleNavigate} lang={lang} />
    </div>
  );
}
