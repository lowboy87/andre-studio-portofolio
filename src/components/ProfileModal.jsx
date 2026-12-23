import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export default function ProfileModal({ open, profile, onClose, onSave }) {
  const [primary, setPrimary] = useState('');
  const [suffix, setSuffix] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');
  const [socialHandle, setSocialHandle] = useState('');
  const [socialUrl, setSocialUrl] = useState('');

  useEffect(() => {
    if (!open) return;
    setPrimary(profile.primary || '');
    setSuffix(profile.suffix || '');
    setBio(profile.bio || '');
    setLocation(profile.location || '');
    setEmail(profile.email || '');
    setSocialHandle(profile.socialHandle || '');
    setSocialUrl(profile.socialUrl || '');
  }, [open, profile]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      primary: primary.trim() || 'andre',
      suffix: suffix.trim(),
      bio: bio.trim(),
      location: location.trim() || 'Indonesia',
      email: email.trim() || 'halo@andre.studio',
      socialHandle: socialHandle.trim() || '@andre.studio',
      socialUrl: socialUrl.trim()
    });
  };

  return (
    <div
      id="profileModal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profileModalTitle"
    >
      <div className="modal-panel animate-fade-in-up min-w-0 w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl nested-inner shadow-2xl">
        <div className="modal-sticky-header sticky top-0 z-10 flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4 border-b border-white/10 bg-[#0e1118]/95 backdrop-blur">
          <h3 id="profileModalTitle" className="min-w-0 break-words font-display text-lg font-semibold text-white">
            Edit Profil Kreator
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup profil"
            className="w-11 h-11 shrink-0 rounded-full liquid-glass hover:bg-white/10 flex items-center justify-center text-gray-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="min-w-0 p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="profPrimary" className="block text-xs font-medium text-gray-300 mb-1.5">
                Kata Depan Logo
              </label>
              <input
                id="profPrimary"
                type="text"
                required
                value={primary}
                onChange={(e) => setPrimary(e.target.value)}
                placeholder="andre"
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label htmlFor="profSuffix" className="block text-xs font-medium text-gray-300 mb-1.5">
                Akhiran Logo
              </label>
              <input
                id="profSuffix"
                type="text"
                value={suffix}
                onChange={(e) => setSuffix(e.target.value)}
                placeholder=".studio"
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>

          <div>
            <label htmlFor="profBio" className="block text-xs font-medium text-gray-300 mb-1.5">
              Bio Singkat di Hero
            </label>
            <textarea
              id="profBio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="profLocation" className="block text-xs font-medium text-gray-300 mb-1.5">
                Kota / Domisili
              </label>
              <input
                id="profLocation"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label htmlFor="profEmail" className="block text-xs font-medium text-gray-300 mb-1.5">
                Email Kontak
              </label>
              <input
                id="profEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="profSocialHandle" className="block text-xs font-medium text-gray-300 mb-1.5">
                Handle Sosial
              </label>
              <input
                id="profSocialHandle"
                type="text"
                value={socialHandle}
                onChange={(e) => setSocialHandle(e.target.value)}
                placeholder="@andre.studio"
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label htmlFor="profSocialUrl" className="block text-xs font-medium text-gray-300 mb-1.5">
                URL Sosial (Opsional)
              </label>
              <input
                id="profSocialUrl"
                type="url"
                value={socialUrl}
                onChange={(e) => setSocialUrl(e.target.value)}
                placeholder="https://instagram.com/..."
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>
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
              Simpan Profil
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
