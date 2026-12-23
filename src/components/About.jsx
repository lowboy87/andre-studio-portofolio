import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';

const HIGHLIGHTS = [
  {
    metric: '9:16',
    metricClass: 'text-white',
    img: ASSETS.garnier,
    alt: 'Poster vertikal Garnier Bright Complete',
    title: 'Desain Vertikal',
    sub: 'Story · Reels · TikTok'
  },
  {
    metric: '3:4',
    metricClass: 'text-warm-grad',
    img: ASSETS.hyaluC,
    alt: 'Poster serum Hyalu-C dari The Originote',
    title: 'Poster & Key Visual',
    sub: 'Poster 2:3 dan 3:4 · Story 9:16'
  },
  {
    metric: '1–3s',
    metricClass: 'text-emerald-300',
    img: ASSETS.monacoRoyale,
    alt: 'Poster parfum Mykonos Monaco Royale',
    title: 'Fokus Hook Pembuka',
    sub: 'Pacing · Sound Sync · Grade'
  }
];

export default function About() {
  return (
    <section id="tentang" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 reveal">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-glass text-[11px] font-medium text-gray-300 mb-4">
            <span className="text-sky-400 font-semibold">01</span>
            <span className="text-white/25">|</span>
            <span>Tentang saya</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
            Editing adalah{' '}
            <span className="font-serif italic font-normal text-iridescent">bahasa visual</span> saya.
          </h2>
        </div>
        <a
          href="#karya"
          className="motion-button self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass hover:bg-white/10 text-xs sm:text-sm font-medium text-white transition-colors shrink-0"
        >
          <span>Jelajahi galeri</span>
          <ArrowRight className="w-4 h-4 text-emerald-400" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {HIGHLIGHTS.map((card, i) => (
          <div
            key={card.metric}
            className="nested-frame min-w-0 reveal"
            style={{ '--reveal-delay': `${i * 90}ms` }}
          >
            <div className="nested-inner p-4 lg:p-6 h-full flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className={`font-display text-4xl lg:text-5xl font-bold tracking-tight ${card.metricClass}`}>
                  {card.metric}
                </div>
                <img
                  src={card.img}
                  alt={card.alt}
                  className="w-10 h-10 lg:w-14 lg:h-14 rounded-xl object-cover border border-white/15 shrink-0"
                />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{card.title}</div>
                <div className="text-xs text-gray-400 mt-0.5">{card.sub}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
