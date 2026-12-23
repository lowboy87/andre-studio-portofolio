import { useState } from 'react';
import { Globe, Mail, MapPin } from 'lucide-react';

export default function Contact({ profile, onCopyEmail, onNotify }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Pertanyaan Proyek Kreatif dari ${name.trim()}`);
    const body = encodeURIComponent(`Halo,\n\nNama: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}\n`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onNotify('Membuka aplikasi email...');
  };

  const hasValidSocial = profile.socialUrl && profile.socialUrl.startsWith('http');

  return (
    <section id="kontak" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 min-w-0 reveal-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-400 mb-2">Kontak</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.1] mb-6">
            Ceritakan{' '}
            <span className="font-serif italic font-normal text-pink-300">ide kamu,</span> saya yang eksekusi.
          </h2>

          <div className="space-y-4">
            <button
              type="button"
              onClick={onCopyEmail}
              className="motion-button w-full flex items-center gap-3.5 text-left p-3 rounded-2xl liquid-glass hover:bg-white/[0.06] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-pink-500/15 border border-pink-400/25 flex items-center justify-center text-pink-300 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] text-gray-400">Email (klik untuk salin)</div>
                <div className="text-sm font-medium text-white [overflow-wrap:anywhere]">{profile.email}</div>
              </div>
            </button>

            <div className="flex items-center gap-3.5 p-3 rounded-2xl liquid-glass">
              <div className="w-10 h-10 rounded-full bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] text-gray-400">Domisili</div>
                <div className="text-sm font-medium text-white [overflow-wrap:anywhere]">{profile.location}</div>
              </div>
            </div>

            <a
              href={hasValidSocial ? profile.socialUrl : '#kontak'}
              target={hasValidSocial ? '_blank' : undefined}
              rel={hasValidSocial ? 'noopener noreferrer' : undefined}
              className="motion-button flex items-center gap-3.5 p-3 rounded-2xl liquid-glass hover:bg-white/[0.06] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-300 shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] text-gray-400">Website</div>
                <div className="text-sm font-medium text-white [overflow-wrap:anywhere]">{profile.socialHandle || 'Sosial Media'}</div>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 reveal-right">
          <div className="nested-frame">
            <form onSubmit={handleSubmit} className="nested-inner p-4 sm:p-6 lg:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 [&>*]:min-w-0">
                <div>
                  <label htmlFor="cName" className="block text-xs font-medium text-gray-300 mb-1.5">
                    Nama
                  </label>
                  <input
                    id="cName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama kamu"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="cEmail" className="block text-xs font-medium text-gray-300 mb-1.5">
                    Email
                  </label>
                  <input
                    id="cEmail"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@brand.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cMessage" className="block text-xs font-medium text-gray-300 mb-1.5">
                  Pesan / Brief Singkat
                </label>
                <textarea
                  id="cMessage"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan kebutuhan video iklan atau poster kamu (format, durasi, referensi)..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="motion-button w-full py-3 rounded-xl bg-white text-[#0b0d12] hover:bg-gray-200 font-semibold text-sm transition-colors"
              >
                Kirim pesan
              </button>
              <p className="text-[11px] text-center text-gray-500">
                Tombol ini membuka aplikasi email kamu dengan draf pesan yang sudah terisi.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
