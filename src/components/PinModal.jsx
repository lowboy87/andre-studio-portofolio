import { useEffect, useRef, useState } from 'react';
import { Lock, X } from 'lucide-react';

export default function PinModal({ open, onClose, onVerify }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setPin('');
    setError('');
    const timer = setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 60);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onVerify(pin);
    if (!ok) {
      setError('PIN salah. Coba lagi.');
      setPin('');
      if (inputRef.current) inputRef.current.focus();
    }
  };

  return (
    <div
      id="pinModal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pinModalTitle"
    >
      <div className="modal-panel animate-fade-in-up min-w-0 w-full max-w-sm overflow-y-auto overscroll-contain rounded-3xl nested-inner shadow-2xl">
        <div className="modal-sticky-header sticky top-0 z-10 flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4 border-b border-white/10 bg-[#0e1118]/95 backdrop-blur">
          <div className="min-w-0 flex items-center gap-2">
            <Lock className="w-4 h-4 shrink-0 text-sky-400" />
            <h3 id="pinModalTitle" className="min-w-0 break-words font-display text-base font-semibold text-white">
              Verifikasi PIN Pemilik
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup verifikasi PIN"
            className="w-11 h-11 shrink-0 rounded-full liquid-glass hover:bg-white/10 flex items-center justify-center text-gray-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="min-w-0 p-4 sm:p-6 space-y-4">
          <p className="text-xs text-gray-400 leading-relaxed">
            Masukkan PIN untuk membuka akses ubah profil, tambah, edit, atau hapus karya.
          </p>

          <div>
            <label htmlFor="ownerPinInput" className="block text-xs font-medium text-gray-300 mb-1.5">
              PIN Akses
            </label>
            <input
              ref={inputRef}
              id="ownerPinInput"
              type="password"
              inputMode="numeric"
              autoComplete="current-password"
              required
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                if (error) setError('');
              }}
              placeholder="••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-center tracking-[0.35em] text-base text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
            />
            {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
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
              Buka Akses
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
