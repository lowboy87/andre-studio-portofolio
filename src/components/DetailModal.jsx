import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { useResolvedVideoUrl } from '../utils/videoStore';
import { getVideoEmbedUrl, resolveImageUrl } from '../utils/driveHelper';
import { categories, categoryOf } from '../data/portfolioData';

function isDirectVideoUrl(url) {
  if (!url) return false;
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url.trim());
}

export default function DetailModal({
  item,
  currentIndex,
  totalCount,
  onClose,
  onStep
}) {
  const [videoError, setVideoError] = useState(false);
  const resolvedLocalVideo = useResolvedVideoUrl(item?.videoSrc, item?.videoIdbKey);
  const contentRef = useRef(null);
  const previousItemIdRef = useRef(null);

  useLayoutEffect(() => {
    const previousItemId = previousItemIdRef.current;
    previousItemIdRef.current = item?.id || null;
    const content = contentRef.current;
    if (!previousItemId || !item?.id || previousItemId === item.id || !content) return undefined;

    content.closest('.modal-panel').scrollTop = 0;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionPreference.matches || typeof content.animate !== 'function') return undefined;

    const animation = content.animate(
      [
        { opacity: 0.2, transform: 'translate3d(0, 12px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' }
      ],
      { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' }
    );
    const onMotionChange = () => {
      if (motionPreference.matches) animation.cancel();
    };
    motionPreference.addEventListener('change', onMotionChange);
    return () => {
      animation.cancel();
      motionPreference.removeEventListener('change', onMotionChange);
    };
  }, [item?.id]);

  useEffect(() => {
    setVideoError(false);
  }, [item?.id, resolvedLocalVideo]);

  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.target instanceof HTMLVideoElement && e.key !== 'Escape') return;
      if (e.key === 'ArrowLeft') onStep(-1);
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onStep, onClose]);

  if (!item) return null;

  const isVideo = item.type === 'video';
  const verticalVideo = isVideo && item.ratio === '9:16';
  const directVideoFileUrl = isDirectVideoUrl(item.videoUrl) ? item.videoUrl : '';
  const playableVideoSrc = (item.videoIdbKey ? resolvedLocalVideo : item.videoSrc) || directVideoFileUrl;
  const embedUrl = !playableVideoSrc || videoError ? getVideoEmbedUrl(item.videoUrl) : '';
  const resolvedPosterImg = resolveImageUrl(item.image);

  return (
    <div
      id="detailModal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detailTitle"
    >
      <div className="modal-panel animate-fade-in-up min-w-0 w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl nested-inner shadow-2xl">
        <div className="modal-sticky-header sticky top-0 z-10 flex flex-col items-stretch gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-4 border-b border-white/10 bg-[#0e1118]/95 backdrop-blur">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="max-w-full break-words px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-400/15 text-sky-300 border border-sky-400/25">
              {categories[categoryOf(item)]}
            </span>
            <span className="max-w-full break-words px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-400/10 text-amber-300 border border-amber-400/25">
              {item.status || 'Konsep Spekulatif'}
            </span>
          </div>
          <div className="flex items-center justify-end gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Karya sebelumnya"
              title="Sebelumnya (←)"
              className="w-11 h-11 shrink-0 rounded-full liquid-glass hover:bg-white/10 flex items-center justify-center text-gray-200 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] text-gray-400 px-1 min-w-[42px] text-center font-medium">
              {currentIndex + 1}/{Math.max(1, totalCount)}
            </span>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Karya berikutnya"
              title="Berikutnya (→)"
              className="w-11 h-11 shrink-0 rounded-full liquid-glass hover:bg-white/10 flex items-center justify-center text-gray-200 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail"
              className="ml-1 w-11 h-11 shrink-0 rounded-full liquid-glass hover:bg-white/10 flex items-center justify-center text-gray-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div ref={contentRef} className="detail-content min-w-0 break-words p-4 sm:p-6">
          <div className="mb-5 rounded-2xl overflow-hidden border border-white/10 bg-black/70 flex flex-col items-center justify-center relative">
            {!isVideo && resolvedPosterImg ? (
              <img
                key={resolvedPosterImg}
                src={resolvedPosterImg}
                alt={`Poster ${item.brand} ${item.title}`}
                className="w-full max-h-[min(74dvh,900px)] object-contain"
              />
            ) : playableVideoSrc && !videoError ? (
              <video
                key={playableVideoSrc}
                src={playableVideoSrc}
                poster={item.hasCustomThumb ? item.image : undefined}
                aria-label={item.title}
                controls
                controlsList="nodownload"
                playsInline
                preload="auto"
                onError={() => setVideoError(true)}
                className={`w-full object-contain bg-black ${verticalVideo ? 'aspect-[9/16] max-h-[68dvh]' : 'max-h-[55vh] sm:max-h-[440px]'}`}
              />
            ) : embedUrl ? (
              <iframe
                src={embedUrl}
                title={item.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className={`w-full border-0 ${verticalVideo ? 'aspect-[9/16] max-h-[68dvh]' : 'aspect-video max-h-[50vh] sm:max-h-[440px]'}`}
              />
            ) : resolvedPosterImg ? (
              <img
                src={resolvedPosterImg}
                alt={item.title}
                className="w-full max-h-[60vh] sm:max-h-[430px] object-contain"
              />
            ) : !isVideo ? (
              <p className="p-6 text-sm text-gray-400">Poster tidak tersedia.</p>
            ) : null}
          </div>

          {isVideo && !embedUrl && (videoError || !playableVideoSrc) && (
            <p role="status" className="mb-4 px-4 py-2.5 rounded-xl liquid-glass text-sm text-gray-300">
              Video belum bisa diputar. Coba muat ulang halaman.
            </p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div className="min-w-0">
              <h3 id="detailTitle" className="font-display text-xl sm:text-2xl font-semibold text-white mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400">
                <span>{item.brand}</span>{item.year && <span> • {item.year}</span>}
              </p>
            </div>
            {!isVideo && resolvedPosterImg.startsWith('/assets/Poster/') && (
              <a
                href={resolvedPosterImg}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full liquid-glass hover:bg-white/10 text-xs font-medium text-gray-200 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                <span>Ukuran asli</span>
              </a>
            )}
          </div>

          <div className={`grid gap-3 mb-6 ${item.tools ? 'grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'}`}>
            <div className="rounded-xl liquid-glass p-3">
              <div className="text-[11px] text-gray-400 mb-0.5">Rasio</div>
              <div className="text-sm font-semibold text-white">{item.ratio || '-'}</div>
            </div>
            <div className="rounded-xl liquid-glass p-3">
              <div className="text-[11px] text-gray-400 mb-0.5">{isVideo ? 'Durasi' : 'Ukuran'}</div>
              <div className="text-sm font-semibold text-white">{item.duration || '-'}</div>
            </div>
            <div className="rounded-xl liquid-glass p-3">
              <div className="text-[11px] text-gray-400 mb-0.5">{isVideo ? 'Platform' : 'Media'}</div>
              <div className="text-sm font-semibold text-white break-words">{item.platform || '-'}</div>
            </div>
            {item.tools && (
              <div className="rounded-xl liquid-glass p-3">
                <div className="text-[11px] text-gray-400 mb-0.5">Tools</div>
                <div className="text-sm font-semibold text-white break-words">{item.tools}</div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
            <div className="rounded-2xl liquid-glass p-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-sky-400 mb-1.5">
                {isVideo ? 'Tujuan & Audiens' : 'Tujuan desain'}
              </h4>
              <p className="text-gray-300">{item.objective || 'Belum ditambahkan.'}</p>
            </div>
            <div className="rounded-2xl liquid-glass p-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-pink-400 mb-1.5">
                {isVideo ? 'Konsep Kreatif & Hook' : 'Konsep visual'}
              </h4>
              <p className="text-gray-300">{item.concept || 'Belum ditambahkan.'}</p>
            </div>
            <div className="rounded-2xl liquid-glass p-4 md:col-span-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 mb-1.5">
                {isVideo ? 'Catatan Proses & Refleksi' : 'Detail komposisi'}
              </h4>
              <p className="text-gray-300">{item.reflection || 'Belum ditambahkan.'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
