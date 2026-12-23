import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Box, Clapperboard, FolderSearch, Image as ImageIcon, Play, Search } from 'lucide-react';
import { useResolvedVideoUrl } from '../utils/videoStore';
import { resolveImageUrl } from '../utils/driveHelper';

function CardMedia({ item }) {
  const resolvedVideo = useResolvedVideoUrl(item.videoSrc, item.videoIdbKey);
  if (resolvedVideo && !item.hasCustomThumb) {
    return (
      <video
        src={resolvedVideo}
        muted
        playsInline
        preload="metadata"
        className="img-zoom w-full h-full object-cover"
      />
    );
  }
  const image = resolveImageUrl(item.image);
  if (!image) {
    return item.type === 'video' ? null : (
      <div className="grid h-full place-items-center text-gray-400">
        <ImageIcon aria-label="Belum ada gambar" className="h-9 w-9" />
      </div>
    );
  }
  return (
    <img
      src={image}
      alt={item.type === 'poster' ? `Poster ${item.brand} ${item.title}` : item.title}
      loading="lazy"
      decoding="async"
      className={item.type === 'poster' ? 'w-full h-full object-contain' : 'img-zoom w-full h-full object-cover'}
    />
  );
}

const groupIcons = { motion: Box, ads: Clapperboard, poster: ImageIcon };

function WorkCard({ item, index, onSelect }) {
  const video = item.type === 'video';
  const [width, height] = (item.ratio || '').split(':').map(Number);
  const ratio = width > 0 && height > 0 ? width / height : 3 / 4;
  const label = video ? `Tonton ${item.videoKind || 'Iklan Produk'} — ${item.title}` : `Lihat poster ${item.brand} ${item.title}`;
  return (
    <article
      className="portfolio-card nested-frame reveal group"
      style={{ '--reveal-delay': `${Math.min(index * 70, 210)}ms`, '--art-ratio': ratio }}
    >
      <button
        type="button"
        onClick={() => onSelect(item.id)}
        className="gallery-card-content nested-inner flex h-full w-full min-w-0 flex-col overflow-hidden text-left"
        data-gallery-entry
        aria-label={label}
      >
        <div className={`gallery-preview relative w-full overflow-hidden ${video ? 'aspect-[9/16]' : ''}`}>
          <CardMedia item={item} />
          {video && (
            <span className="video-time absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold tabular-nums">
              <Play className="w-3 h-3 fill-current" />
              {item.duration || 'Putar'}
            </span>
          )}
        </div>
        <div className="gallery-caption flex w-full flex-1 items-center gap-2">
          <div className="min-w-0 flex-1">
            {!video && <span className="block text-xs font-medium text-gray-400 mb-1">{item.brand}</span>}
            <span className="font-display block text-white font-semibold leading-snug [overflow-wrap:anywhere] group-hover:text-sky-300 transition-colors">
              {item.title}
            </span>
          </div>
          <ArrowUpRight className="hidden sm:block w-4 h-4 shrink-0 text-gray-400 group-hover:text-sky-300" />
        </div>
      </button>
    </article>
  );
}

function WorkGroup({ group, onSelect, showHeading }) {
  const Icon = groupIcons[group.key];
  const isPoster = group.key === 'poster';
  return (
    <div className={`work-group min-w-0 ${isPoster ? 'poster-group' : 'video-group'}`} data-category={group.key}>
      {showHeading && (
        <h3 className="flex items-center gap-2.5 font-display font-semibold text-lg text-white mb-4">
          <Icon aria-hidden="true" className="group-icon h-5 w-5" />
          {group.label}
          <span className="ml-2 flex-1 border-t border-white/10" />
        </h3>
      )}
      <div className={isPoster ? 'poster-list' : 'video-list'}>
        {group.entries.map((item, index) => (
          <WorkCard key={item.id} item={item} index={index} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

export default function Gallery({
  groups,
  filter,
  search,
  onFilterChange,
  onSearchChange,
  onResetFilter,
  onSelectItem
}) {
  const [hoveredFilter, setHoveredFilter] = useState(null);
  const [pillStyle, setPillStyle] = useState({ opacity: 0 });
  const btnRefs = useRef({});
  const resultsRef = useRef(null);
  const visibleGroups = groups.filter((group) => group.entries.length);
  const resultsKey = JSON.stringify([filter, Boolean(search), visibleGroups.map((group) => group.entries.map((item) => item.id))]);
  const previousResultsRef = useRef(resultsKey);

  // Animate the card contents so their entrance never competes with frame hover/tilt.
  useLayoutEffect(() => {
    if (previousResultsRef.current === resultsKey) return undefined;
    previousResultsRef.current = resultsKey;

    const container = resultsRef.current;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!container || motionPreference.matches) return undefined;

    const bounds = container.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return undefined;

    const targets = container.matches('[data-gallery-entry]')
      ? [container]
      : container.querySelectorAll('[data-gallery-entry]');
    const animations = [];
    targets.forEach((target, index) => {
      if (typeof target.animate !== 'function') return;
      const rect = target.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      animations.push(
        target.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 18px, 0) scale(0.985)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
          ],
          {
            duration: 460,
            delay: Math.min(index * 55, 220),
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'backwards'
          }
        )
      );
    });

    const cancelAnimations = () => animations.forEach((animation) => animation.cancel());
    const onMotionChange = () => {
      if (motionPreference.matches) cancelAnimations();
    };
    motionPreference.addEventListener('change', onMotionChange);
    return () => {
      cancelAnimations();
      motionPreference.removeEventListener('change', onMotionChange);
    };
  }, [resultsKey]);

  const tabs = [
    { key: 'all', label: 'Semua', total: groups.reduce((sum, group) => sum + group.total, 0) },
    ...groups
  ];
  const tabCounts = tabs.map((tab) => tab.total).join(',');

  useLayoutEffect(() => {
    const el = btnRefs.current[hoveredFilter || filter];
    if (!el) return;
    const sync = () => setPillStyle({
      width: el.offsetWidth,
      height: el.offsetHeight,
      top: 0,
      transform: `translate3d(${el.offsetLeft}px, ${el.offsetTop}px, 0)`,
      opacity: 1
    });
    sync();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(sync);
    Object.values(btnRefs.current).forEach((btn) => btn && observer.observe(btn));
    return () => observer.disconnect();
  }, [filter, hoveredFilter, tabCounts]);

  return (
    <section id="karya" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 reveal">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-2">
          Proyek &amp; Poster
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
          Karya yang saya{' '}
          <span className="font-serif italic font-normal text-emerald-300">banggakan.</span>
        </h2>
      </div>

      {/* Glass Filter & Search Bar */}
      <div className="flex min-w-0 flex-col lg:flex-row lg:items-center justify-between gap-2 mb-8 p-2 rounded-2xl liquid-glass">
        <div
          onMouseLeave={() => setHoveredFilter(null)}
          onBlur={() => setHoveredFilter(null)}
          className="relative grid grid-cols-2 sm:grid-cols-4 lg:flex w-full min-w-0 items-center gap-1 rounded-xl lg:flex-1"
          role="group"
          aria-label="Filter kategori karya"
        >
          <span className="filter-glass-pill" aria-hidden="true" style={pillStyle} />
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  btnRefs.current[tab.key] = el;
                }}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(tab.key)}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHoveredFilter(tab.key); }}
                onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setHoveredFilter(tab.key); }}
                className={`filter-btn relative z-10 inline-flex items-center justify-center gap-2 min-h-11 px-1 lg:px-4 py-2 rounded-xl text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  active ? 'is-active font-semibold' : 'font-medium'
                }`}
              >
                {tab.label}
                <span className="text-[11px] font-medium tabular-nums opacity-75">({tab.total})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full min-w-0 lg:shrink-0 lg:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari karya atau merek"
            aria-label="Cari karya"
            className="min-h-11 w-full min-w-0 pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-sky-400 transition-colors"
          />
        </div>
      </div>

      {visibleGroups.length > 0 ? (
        <div ref={resultsRef} id="portfolioGrid" className="work-groups">
          {visibleGroups.map((group) => (
            <WorkGroup key={group.key} group={group} onSelect={onSelectItem} showHeading={filter === 'all'} />
          ))}
        </div>
      ) : (
        <div ref={resultsRef} data-gallery-entry className="text-center py-16 px-4 rounded-3xl liquid-glass border-dashed">
          <FolderSearch className="w-10 h-10 text-gray-500 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white mb-1">Tidak ada karya yang cocok</h3>
          <p className="text-sm text-gray-400 mb-4">Coba ganti kata kunci atau reset filter kategori.</p>
          <button
            type="button"
            onClick={onResetFilter}
            className="motion-button min-h-11 px-4 py-2 rounded-full bg-white text-[#0b0d12] text-xs font-semibold hover:bg-gray-200 transition-colors"
          >
            Tampilkan Semua Karya
          </button>
        </div>
      )}
    </section>
  );
}
