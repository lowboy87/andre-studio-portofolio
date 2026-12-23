import { useEffect, useState } from 'react';
import { Link2, X } from 'lucide-react';
import { categories, categoryOf } from '../data/portfolioData';
import { saveVideoBlob, useResolvedVideoUrl } from '../utils/videoStore';
import { extractDriveFileId, resolveImageUrl } from '../utils/driveHelper';

function compressImageFile(file, maxDim = 1400, quality = 0.84) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(dataUrl);
          return;
        }
        const scale = Math.min(1, maxDim / Math.max(w, h));
        const targetW = Math.round(w * scale);
        const targetH = Math.round(h * scale);
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const outType = file.type === 'image/png' && file.size < 350 * 1024 ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outType, quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

export default function WorkFormModal({ open, itemToEdit, onClose, onSave }) {
  const [category, setCategory] = useState('ads');
  const type = category === 'poster' ? 'poster' : 'video';
  const [status, setStatus] = useState('Konsep Spekulatif');
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [year, setYear] = useState('2026');
  const [ratio, setRatio] = useState('16:9');
  const [duration, setDuration] = useState('0:30');
  const [platform, setPlatform] = useState('Reels & TikTok');
  const [tools, setTools] = useState('CapCut');
  const [videoUrl, setVideoUrl] = useState('');
  const [objective, setObjective] = useState('');
  const [concept, setConcept] = useState('');
  const [reflection, setReflection] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [imageLink, setImageLink] = useState('');
  const [videoSrc, setVideoSrc] = useState('');
  const [videoIdbKey, setVideoIdbKey] = useState('');
  const [thumbHint, setThumbHint] = useState('');
  const [videoHint, setVideoHint] = useState('');
  const resolvedVideoPreview = useResolvedVideoUrl(videoSrc, videoIdbKey);

  useEffect(() => {
    if (!open) return;
    setThumbHint('');
    setVideoHint('');
    if (itemToEdit) {
      setCategory(categoryOf(itemToEdit));
      setStatus(itemToEdit.status || 'Konsep Spekulatif');
      setTitle(itemToEdit.title || '');
      setBrand(itemToEdit.brand || '');
      setYear(itemToEdit.year || '');
      setRatio(itemToEdit.ratio || '16:9');
      setDuration(itemToEdit.duration || '');
      setPlatform(itemToEdit.platform || '');
      setTools(itemToEdit.tools || '');
      setVideoUrl(itemToEdit.videoUrl || '');
      setObjective(itemToEdit.objective || '');
      setConcept(itemToEdit.concept || '');
      setReflection(itemToEdit.reflection || '');
      setImagePreview(itemToEdit.image || '');
      setImageLink(
        itemToEdit.image && itemToEdit.image.startsWith('http') ? itemToEdit.image : ''
      );
      setVideoSrc(itemToEdit.videoSrc || '');
      setVideoIdbKey(itemToEdit.videoIdbKey || '');
    } else {
      setCategory('ads');
      setStatus('Konsep Spekulatif');
      setTitle('');
      setBrand('');
      setYear('2026');
      setRatio('16:9');
      setDuration('0:30');
      setPlatform('Reels & TikTok');
      setTools('CapCut');
      setVideoUrl('');
      setObjective('');
      setConcept('');
      setReflection('');
      setImagePreview('');
      setImageLink('');
      setVideoSrc('');
      setVideoIdbKey('');
    }
  }, [open, itemToEdit]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    const isVideo = nextCategory !== 'poster';
    if (!itemToEdit && isVideo !== (type === 'video')) {
      setRatio(isVideo ? '16:9' : '3:4');
      setDuration(isVideo ? '0:30' : '1080 × 1440 px');
      setPlatform(isVideo ? 'Reels & TikTok' : 'Instagram Feed & Cetak');
      setTools(isVideo ? 'CapCut' : 'Photoshop, Illustrator');
    }
  };

  const handleThumbChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    setThumbHint('Mengoptimalkan gambar...');
    const optimized = await compressImageFile(file);
    if (!optimized) return;
    setImagePreview(optimized);
    setImageLink('');
    const approxKb = Math.round((optimized.length * 3) / 4 / 1024);
    setThumbHint(`Thumbnail/poster siap & dioptimalkan (${approxKb} KB)`);
  };

  const handleImageLinkChange = (val) => {
    setImageLink(val);
    const resolved = resolveImageUrl(val);
    if (resolved) {
      setImagePreview(resolved);
      const driveId = extractDriveFileId(val);
      setThumbHint(
        driveId
          ? 'Link Google Drive terdeteksi. Pastikan akses file diset "Siapa saja yang memiliki link".'
          : 'Tautan gambar diterapkan.'
      );
    } else if (!val.trim()) {
      setImagePreview('');
      setThumbHint('');
    }
  };

  const handleVideoFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !file.type.startsWith('video/')) return;
    const idbKey = `vid-blob-${Date.now()}`;
    try {
      await saveVideoBlob(idbKey, file);
      setVideoIdbKey(idbKey);
      setVideoSrc('');
      setVideoHint(`Video tersimpan (${(file.size / (1024 * 1024)).toFixed(1)} MB) & siap diputar.`);
    } catch {
      const blobUrl = URL.createObjectURL(file);
      setVideoIdbKey('');
      setVideoSrc(blobUrl);
      setVideoHint(`Video siap diputar (${(file.size / (1024 * 1024)).toFixed(1)} MB).`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(
      {
        id: itemToEdit ? itemToEdit.id : `karya-${Date.now()}`,
        type,
        videoKind: type === 'video' ? categories[category] : undefined,
        status,
        title: title.trim(),
        brand: brand.trim(),
        year: year.trim(),
        ratio: ratio.trim() || (type === 'video' ? '16:9' : '3:4'),
        duration: duration.trim() || (type === 'video' ? '0:30' : 'Poster'),
        platform: platform.trim() || 'Media Sosial',
        tools: tools.trim(),
        videoUrl: type === 'video' ? videoUrl.trim() : '',
        videoSrc: type === 'video' ? videoSrc || '' : '',
        videoIdbKey: type === 'video' ? videoIdbKey || '' : '',
        objective: objective.trim(),
        concept: concept.trim(),
        reflection: reflection.trim(),
        image: imagePreview || itemToEdit?.image || '',
        hasCustomThumb: Boolean(imagePreview) || Boolean(itemToEdit?.hasCustomThumb)
      },
      Boolean(itemToEdit)
    );
  };

  return (
    <div
      id="workFormModal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workFormTitle"
    >
      <div className="modal-panel animate-fade-in-up min-w-0 w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl nested-inner shadow-2xl">
        <div className="modal-sticky-header sticky top-0 z-10 flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4 border-b border-white/10 bg-[#0e1118]/95 backdrop-blur">
          <h3 id="workFormTitle" className="min-w-0 break-words font-display text-lg font-semibold text-white">
            {itemToEdit ? 'Edit Karya' : 'Tambah Karya Baru'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="w-11 h-11 shrink-0 rounded-full liquid-glass hover:bg-white/10 flex items-center justify-center text-gray-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="min-w-0 p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fieldCategory" className="block text-xs font-medium text-gray-300 mb-1.5">
                Jenis Karya
              </label>
              <select
                id="fieldCategory"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              >
                {Object.entries(categories).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="fieldStatus" className="block text-xs font-medium text-gray-300 mb-1.5">
                Status Proyek
              </label>
              <select
                id="fieldStatus"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              >
                <option value="Konsep Spekulatif">Konsep Spekulatif (Latihan)</option>
                <option value="Proyek Klien">Proyek Klien Nyata</option>
                <option value="Proyek Personal">Proyek Personal</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="fieldTitle" className="block text-xs font-medium text-gray-300 mb-1.5">
              Judul Karya
            </label>
            <input
              id="fieldTitle"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Iklan Peluncuran Sepatu Lari"
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="fieldBrand" className="block text-xs font-medium text-gray-300 mb-1.5">
                Brand / Produk
              </label>
              <input
                id="fieldBrand"
                type="text"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="Nama brand"
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label htmlFor="fieldYear" className="block text-xs font-medium text-gray-300 mb-1.5">
                Tahun
              </label>
              <input
                id="fieldYear"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label htmlFor="fieldRatio" className="block text-xs font-medium text-gray-300 mb-1.5">
                Rasio
              </label>
              <input
                id="fieldRatio"
                type="text"
                value={ratio}
                onChange={(e) => setRatio(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="fieldDuration" className="block text-xs font-medium text-gray-300 mb-1.5">
                Durasi / Ukuran
              </label>
              <input
                id="fieldDuration"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label htmlFor="fieldPlatform" className="block text-xs font-medium text-gray-300 mb-1.5">
                Platform
              </label>
              <input
                id="fieldPlatform"
                type="text"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label htmlFor="fieldTools" className="block text-xs font-medium text-gray-300 mb-1.5">
                Tools
              </label>
              <input
                id="fieldTools"
                type="text"
                value={tools}
                onChange={(e) => setTools(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>

          {/* 1. Dedicated Thumbnail / Poster Upload OR Google Drive Image Link */}
          <div>
            <label htmlFor="fieldThumbFile" className="block text-xs font-medium text-gray-300 mb-1.5">
              {type === 'video' ? 'Thumbnail Video (Unggah File atau Link Google Drive)' : 'Gambar Poster (Unggah File atau Link Google Drive)'}
            </label>
            <div className="flex flex-col gap-3 p-3 rounded-xl border border-dashed border-white/15 bg-black/40">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview thumbnail"
                    className="w-20 h-20 object-contain rounded-lg border border-white/15 shrink-0 bg-black"
                  />
                )}
                <input
                  id="fieldThumbFile"
                  type="file"
                  accept="image/*"
                  onChange={handleThumbChange}
                  className="min-w-0 w-full max-w-full min-h-11 text-xs text-gray-300 file:mr-2 file:py-2.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-white file:text-[#0b0d12] hover:file:bg-gray-200 cursor-pointer"
                />
              </div>

              <div className="relative">
                <Link2 className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="fieldImageLink"
                  type="url"
                  value={imageLink}
                  onChange={(e) => handleImageLinkChange(e.target.value)}
                  placeholder="Atau tempel link gambar Google Drive (https://drive.google.com/file/d/...)"
                  className="w-full pl-8 pr-3 py-2 rounded-lg bg-black/50 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
                />
              </div>

              {thumbHint && <p className="text-[11px] text-emerald-400">{thumbHint}</p>}
            </div>
          </div>

        {/* File upload and external link for both video categories. */}
          {type === 'video' && (
            <>
              <div>
                <label htmlFor="fieldVideoFile" className="block text-xs font-medium text-gray-300 mb-1.5">
                  Unggah File Video (.mp4, .webm, .mov — Opsional)
                </label>
                <div className="flex flex-col gap-2.5 p-3 rounded-xl border border-dashed border-sky-400/30 bg-black/40">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    {resolvedVideoPreview && (
                      <video
                        src={resolvedVideoPreview}
                        poster={imagePreview || undefined}
                        controls
                        muted
                        playsInline
                        className="w-28 h-20 object-cover rounded-lg border border-white/15 shrink-0 bg-black"
                      />
                    )}
                    <input
                      id="fieldVideoFile"
                      type="file"
                      accept="video/*"
                      onChange={handleVideoFileChange}
                      className="min-w-0 w-full max-w-full min-h-11 text-xs text-gray-300 file:mr-2 file:py-2.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-sky-400 file:text-[#0b0d12] hover:file:bg-sky-300 cursor-pointer"
                    />
                  </div>
                  {videoHint && <p className="text-[11px] text-sky-400">{videoHint}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="fieldVideoUrl" className="block text-xs font-medium text-gray-300 mb-1.5">
                  Tautan Video Eksternal (YouTube / Vimeo / Google Drive — Opsional)
                </label>
                <input
                  id="fieldVideoUrl"
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://youtube.com/... atau https://drive.google.com/..."
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="fieldObjective" className="block text-xs font-medium text-gray-300 mb-1.5">
              Tujuan &amp; Audiens
            </label>
            <textarea
              id="fieldObjective"
              rows={2}
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="fieldConcept" className="block text-xs font-medium text-gray-300 mb-1.5">
              Konsep Kreatif &amp; Hook
            </label>
            <textarea
              id="fieldConcept"
              rows={2}
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="fieldReflection" className="block text-xs font-medium text-gray-300 mb-1.5">
              Catatan Proses &amp; Refleksi
            </label>
            <textarea
              id="fieldReflection"
              rows={2}
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="min-h-11 px-4 py-2 rounded-full liquid-glass hover:bg-white/10 text-sm text-gray-200"
            >
              Batal
            </button>
            <button
              type="submit"
              className="min-h-11 px-5 py-2 rounded-full bg-white text-[#0b0d12] hover:bg-gray-200 text-sm font-semibold"
            >
              Simpan Karya
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
