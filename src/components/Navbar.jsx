import { useEffect, useRef, useState } from 'react';
import { Mail, Menu, Moon, Sun, SunMoon, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'karya', label: 'Karya' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'alur', label: 'Alur' }
];

export default function Navbar({
  profile,
  theme,
  onToggleTheme
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('karya');
  const [hoveredNav, setHoveredNav] = useState(null);
  const [pillStyle, setPillStyle] = useState({ width: 0, x: 0, opacity: 0 });

  const navRef = useRef(null);
  const linkRefs = useRef({});
  const menuButtonRef = useRef(null);

  const movePillTo = (id) => {
    const nav = navRef.current;
    const el = linkRefs.current[id];
    if (!nav || !el || nav.offsetParent === null) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setPillStyle({
      width: elRect.width,
      x: elRect.left - navRect.left,
      opacity: 1
    });
  };

  useEffect(() => {
    const targetId = hoveredNav || activeNav;
    movePillTo(targetId);
  }, [activeNav, hoveredNav]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeDesktopMenu = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener('change', closeDesktopMenu);
    return () => desktop.removeEventListener('change', closeDesktopMenu);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const syncNavWithScroll = () => {
      const scrollY = (window.scrollY || window.pageYOffset || 0) + 180;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const sec = document.getElementById(item.id);
        if (sec && sec.offsetTop <= scrollY) {
          current = item.id;
        }
      }
      setActiveNav(current);
    };

    const handleResize = () => movePillTo(hoveredNav || activeNav);
    window.addEventListener('scroll', syncNavWithScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    const timer = setTimeout(syncNavWithScroll, 120);

    return () => {
      window.removeEventListener('scroll', syncNavWithScroll);
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, [activeNav, hoveredNav]);

  return (
    <header className="site-header fixed top-3 sm:top-4 inset-x-0 z-40 px-3 sm:px-4 load-nav">
      <div className="max-w-4xl mx-auto liquid-glass-nav rounded-full px-2 sm:px-5 h-16 flex items-center justify-between gap-2 sm:gap-3">
        <a
          href="#home"
          className="flex items-center min-h-11 min-w-0 flex-1 lg:flex-initial lg:max-w-[12rem] pl-1"
          aria-label={`Kembali ke beranda ${profile.primary || 'andre'}${profile.suffix || ''}`}
          title={`${profile.primary || 'andre'}${profile.suffix || ''}`}
        >
          <span className="block min-w-0 truncate font-display font-bold text-base tracking-tight">
            <span className="text-iridescent">{profile.primary || 'andre'}</span>
            <span className="text-white">{profile.suffix || ''}</span>
          </span>
        </a>

        <nav
          ref={navRef}
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden lg:flex relative shrink-0 items-center gap-0.5 p-1 rounded-full text-[13px] font-medium"
          aria-label="Navigasi utama"
        >
          <span
            className="nav-glass-pill"
            aria-hidden="true"
            style={{
              width: `${pillStyle.width}px`,
              transform: `translate3d(${pillStyle.x}px, 0, 0)`,
              opacity: pillStyle.opacity
            }}
          />
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                onMouseEnter={() => setHoveredNav(item.id)}
                onFocus={() => setHoveredNav(item.id)}
                onClick={() => setActiveNav(item.id)}
                className={`nav-link relative z-10 inline-flex items-center min-h-11 px-3.5 py-1.5 rounded-full transition-colors ${
                  isActive ? 'is-active text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Ganti tema gelap atau terang"
            title="Ganti Tema Gelap / Terang"
            className="motion-button inline-flex items-center justify-center w-11 h-11 rounded-full liquid-glass hover:bg-white/10 text-gray-200 transition-colors"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-sky-600" />
            ) : (
              <Sun className="w-4 h-4 text-amber-300" />
            )}
          </button>

          <a
            href="#kontak"
            aria-label="Hubungi saya"
            className="motion-button inline-flex items-center justify-center min-h-11 min-w-11 gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-white text-[#0b0d12] hover:bg-gray-200 text-xs font-semibold transition-colors"
          >
            <Mail className="w-4 h-4 sm:hidden" aria-hidden="true" />
            <span className="hidden sm:inline">Hubungi saya</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="motion-button lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full liquid-glass text-gray-200"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="mobile-menu lg:hidden max-w-4xl max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain mx-auto mt-2 liquid-glass-nav rounded-2xl p-4 space-y-2 text-sm"
        >
          <a href="#karya" onClick={() => setMobileOpen(false)} className="flex items-center min-h-11 py-2 text-gray-200 hover:text-white">
            Karya Video &amp; Poster
          </a>
          <a href="#tentang" onClick={() => setMobileOpen(false)} className="flex items-center min-h-11 py-2 text-gray-200 hover:text-white">
            Tentang
          </a>
          <a href="#keahlian" onClick={() => setMobileOpen(false)} className="flex items-center min-h-11 py-2 text-gray-200 hover:text-white">
            Keahlian
          </a>
          <a href="#alur" onClick={() => setMobileOpen(false)} className="flex items-center min-h-11 py-2 text-gray-200 hover:text-white">
            Alur Kerja
          </a>
          <button
            type="button"
            onClick={() => {
              onToggleTheme();
              setMobileOpen(false);
            }}
            className="w-full min-h-11 px-2 py-2 rounded-xl liquid-glass text-xs font-medium text-gray-200 flex items-center justify-center gap-2"
          >
            <SunMoon className="w-3.5 h-3.5 text-amber-300" />
            <span>Ganti Tema Gelap / Terang</span>
          </button>
        </nav>
      )}
    </header>
  );
}
