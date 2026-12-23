import { useEffect, useRef } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { ASSETS, aiToolsList } from '../data/portfolioData';
import TypewriterHeadline from './TypewriterHeadline';

const EDITING_APPS = [
  {
    name: 'CapCut',
    badge: (
      <span className="w-6 h-6 rounded-md bg-white text-[#0b0d12] flex items-center justify-center shrink-0 shadow-sm">
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 7l14 10" />
          <path d="M19 7L5 17" />
          <path d="M4 9.5V14.5" />
          <path d="M20 9.5V14.5" />
        </svg>
      </span>
    )
  },
  {
    name: 'Premiere Pro',
    badge: (
      <span className="w-6 h-6 rounded-md bg-[#00005B] border border-[#9999FF]/70 text-[#9999FF] font-display font-bold text-[10px] tracking-tight flex items-center justify-center shrink-0">
        Pr
      </span>
    )
  },
  {
    name: 'After Effects',
    badge: (
      <span className="w-6 h-6 rounded-md bg-[#00005B] border border-[#9999FF]/70 text-[#9999FF] font-display font-bold text-[10px] tracking-tight flex items-center justify-center shrink-0">
        Ae
      </span>
    )
  },
  {
    name: 'DaVinci Resolve',
    badge: (
      <span className="w-6 h-6 rounded-md bg-[#121620] border border-white/15 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-4 h-4">
          <circle cx="12" cy="7.2" r="3.4" fill="#ff5f57" />
          <circle cx="7.8" cy="14.6" r="3.4" fill="#28c840" />
          <circle cx="16.2" cy="14.6" r="3.4" fill="#38bdf8" />
        </svg>
      </span>
    )
  },
  {
    name: 'Photoshop',
    badge: (
      <span className="w-6 h-6 rounded-md bg-[#001E36] border border-[#31A8FF]/70 text-[#31A8FF] font-display font-bold text-[10px] tracking-tight flex items-center justify-center shrink-0">
        Ps
      </span>
    )
  },
  {
    name: 'Illustrator',
    badge: (
      <span className="w-6 h-6 rounded-md bg-[#330000] border border-[#FF9A00]/70 text-[#FF9A00] font-display font-bold text-[10px] tracking-tight flex items-center justify-center shrink-0">
        Ai
      </span>
    )
  },
  {
    name: 'Lightroom',
    badge: (
      <span className="w-6 h-6 rounded-md bg-[#001E36] border border-[#31A8FF]/70 text-[#31A8FF] font-display font-bold text-[10px] tracking-tight flex items-center justify-center shrink-0">
        Lr
      </span>
    )
  },
  {
    name: 'Sound Design',
    badge: (
      <span className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-400/25 to-sky-400/25 border border-emerald-400/50 text-emerald-300 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4" />
        </svg>
      </span>
    )
  },
  {
    name: 'Figma',
    badge: (
      <span className="w-6 h-6 rounded-md bg-[#121620] border border-white/15 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-3.5 h-4">
          <path d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z" fill="#F24E1E" />
          <path d="M12 3h3.5a3 3 0 0 1 0 6H12V3z" fill="#FF7262" />
          <path d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z" fill="#A259FF" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" fill="#0ACF83" />
        </svg>
      </span>
    )
  }
];

const FAN_CARDS = [
  {
    img: ASSETS.garnier,
    alt: 'Poster Garnier Bright Complete Vitamin C Booster Serum',
    className: 'w-[16%] sm:w-[13%]',
    aspect: 'aspect-[9/16]',
    rest: 'rotate(-12deg) translateY(13%) translateX(5%)',
    delay: '0.48s',
    parallax: 0.16,
    z: ''
  },
  {
    img: ASSETS.hyaluC,
    alt: 'Poster The Originote Hyalu-C Vitamin C Serum',
    className: 'w-[22%] sm:w-[18.5%]',
    rest: 'rotate(-7deg) translateY(5%) translateX(2%)',
    delay: '0.36s',
    parallax: 0.1,
    z: 'z-10'
  },
  {
    img: ASSETS.velixirOrion,
    alt: 'Poster parfum Velixir Orion Eau de Parfum',
    className: 'w-[22.5%] sm:w-[19%]',
    aspect: 'aspect-[2/3]',
    borderClass: 'border-white/25',
    rest: 'rotate(-2deg) translateY(-1%)',
    delay: '0.24s',
    parallax: 0.04,
    z: 'z-20'
  },
  {
    img: ASSETS.kelaya,
    alt: 'Poster Kelaya Hair Treatment Shampoo',
    className: 'w-[25.5%] sm:w-[21.5%]',
    borderClass: 'border-white/25',
    rest: 'rotate(2deg) translateY(-1%)',
    delay: '0.24s',
    parallax: 0.04,
    z: 'z-20'
  },
  {
    img: ASSETS.morris,
    alt: 'Poster parfum Morris Luxury Star Glam Edition',
    className: 'w-[22%] sm:w-[18.5%]',
    rest: 'rotate(7deg) translateY(5%) translateX(-2%)',
    delay: '0.36s',
    parallax: 0.1,
    z: 'z-10'
  },
  {
    img: ASSETS.monacoRoyale,
    alt: 'Poster parfum Mykonos Monaco Royale',
    className: 'w-[16%] sm:w-[13%]',
    aspect: 'aspect-[9/16]',
    rest: 'rotate(12deg) translateY(13%) translateX(-5%)',
    delay: '0.48s',
    parallax: 0.16,
    z: ''
  }
];

export default function Hero({ bio, hasVideos, hasPosters, onJumpFilter }) {
  const fanRefs = useRef([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let lastOffset = -1;

    const updateParallax = () => {
      frame = 0;
      const offset = reducedMotion.matches
        ? 0
        : Math.min(950, Math.max(0, window.scrollY || window.pageYOffset || 0));
      if (offset === lastOffset) return;
      lastOffset = offset;

      fanRefs.current.forEach((node, index) => {
        if (!node) return;
        const shift = Math.min(36, offset * FAN_CARDS[index].parallax * 0.55);
        node.style.setProperty('--fan-shift-y', `${shift.toFixed(1)}px`);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };

    const syncMotion = () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastOffset = -1;
      updateParallax();
      if (!reducedMotion.matches) {
        window.addEventListener('scroll', onScroll, { passive: true });
      }
    };

    reducedMotion.addEventListener('change', syncMotion);
    syncMotion();

    return () => {
      window.removeEventListener('scroll', onScroll);
      reducedMotion.removeEventListener('change', syncMotion);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const marqueeApps = [...EDITING_APPS, ...EDITING_APPS];
  const marqueeAi = [...aiToolsList, ...aiToolsList];

  return (
    <section id="home" className="relative pt-28 sm:pt-32 pb-16 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-gradient-to-r from-pink-500/18 via-sky-500/16 to-emerald-400/14 blur-[90px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="load-up delay-2 font-display text-[clamp(2rem,6.5vw,4.125rem)] font-semibold tracking-tight text-white leading-[1.06] max-w-4xl mx-auto mb-6">
          <TypewriterHeadline />
        </h1>

        <p className="load-up delay-3 text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed break-words mb-10">
          {bio}
        </p>

        {/* Poster showcase */}
        <div className="relative max-w-5xl mx-auto pt-16 sm:pt-12 pb-12 sm:pb-14">
          {hasVideos && (
            <button
              type="button"
              onClick={() => onJumpFilter('video')}
              aria-label="Lihat karya video iklan"
              className="hero-float-pill hero-float-pink inline-flex items-center justify-center min-h-11 gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-pink-500/20 border border-pink-400/50 text-pink-200 text-xs font-medium backdrop-blur-md absolute top-0 left-2 sm:-top-2 sm:left-[14%] z-30"
            >
              <span>video ads</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}

          {hasPosters && (
            <button
              type="button"
              onClick={() => onJumpFilter('poster')}
              aria-label="Lihat karya poster"
              className="hero-float-pill hero-float-cyan inline-flex items-center justify-center min-h-11 gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-sky-500/20 border border-sky-400/50 text-sky-200 text-xs font-medium backdrop-blur-md absolute top-0 right-2 sm:right-[13%] z-30"
            >
              <span>poster</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}

          <div className="flex items-center justify-center">
            {FAN_CARDS.map((card, i) => (
              <div
                key={i}
                ref={(node) => { fanRefs.current[i] = node; }}
                className={`fan-slot fan-drift relative shrink-0 ${card.className} ${card.z} ${i > 0 ? '-ml-[4%] sm:-ml-[1%]' : ''}`}
                style={{
                  '--fan-shift-y': '0px',
                  '--float-delay': `${i * -1.3}s`,
                  '--float-duration': `${6.5 + i * 0.7}s`
                }}
              >
                <div
                  className={`fan-card fan-animate w-full ${card.aspect || 'aspect-[3/4]'} rounded-lg sm:rounded-2xl overflow-hidden border ${card.borderClass || 'border-white/15'} bg-[#12151f] shadow-2xl`}
                  style={{ '--fan-rest': card.rest, animationDelay: card.delay }}
                >
                  <img src={card.img} alt={card.alt} className="fan-image w-full h-full object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="load-up delay-4 flex justify-center mb-14">
          <a
            href="#karya"
            className="motion-button inline-flex items-center justify-center min-h-11 gap-2 px-5 py-2.5 rounded-full bg-white text-[#0b0d12] hover:bg-gray-200 text-sm font-semibold transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Lihat karya</span>
          </a>
        </div>

        {/* Dual-Row Marquee */}
        <div className="load-up delay-5 marquee-wrap relative overflow-hidden border-y border-white/[0.07] py-4 max-w-5xl mx-auto space-y-3">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0b0d12] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0b0d12] to-transparent z-10" />

          <div className="marquee-track items-center gap-3.5 text-xs sm:text-sm font-medium text-gray-400 tracking-wide">
            {marqueeApps.map((t, idx) => (
              <span
                key={`app-${idx}`}
                className="liquid-glass px-3.5 py-2 rounded-full inline-flex items-center gap-2.5 whitespace-nowrap text-gray-100 hover:border-white/30 transition-colors"
              >
                {t.badge}
                <span className="font-medium">{t.name}</span>
              </span>
            ))}
          </div>

          <div className="marquee-track-reverse items-center gap-3.5 text-xs sm:text-sm font-medium text-gray-400 tracking-wide">
            {marqueeAi.map((t, idx) => (
              <span
                key={`ai-${idx}`}
                title={t.name}
                className="liquid-glass p-1.5 rounded-2xl inline-flex items-center justify-center shrink-0 hover:scale-110 hover:border-sky-400/50 transition-all duration-300 shadow-lg"
              >
                <img src={t.img} alt={t.name} className={`w-9 h-9 rounded-xl object-cover ${t.bg}`} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
