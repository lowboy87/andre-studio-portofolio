import { ArrowRight, AudioWaveform, Clapperboard, Image as ImageIcon, Palette } from 'lucide-react';

const WAVE_DELAYS = [
  '0.00s', '0.12s', '0.24s', '0.36s', '0.48s', '0.60s', '0.72s',
  '0.00s', '0.12s', '0.24s', '0.36s', '0.48s', '0.60s', '0.72s',
  '0.00s', '0.12s', '0.24s', '0.36s', '0.48s', '0.60s', '0.72s',
  '0.00s', '0.12s', '0.24s', '0.36s', '0.48s', '0.60s', '0.72s'
];

const SKILLS = [
  {
    icon: Clapperboard,
    iconBg: 'bg-sky-400/15 border-sky-400/25 text-sky-300',
    title: 'Editing Video Iklan',
    desc: 'Cut ritmis, hook visual 1–3 detik, transisi bersih, dan pacing sesuai platform tayang.'
  },
  {
    icon: ImageIcon,
    iconBg: 'bg-pink-400/15 border-pink-400/25 text-pink-300',
    title: 'Desain Poster & Key Visual',
    desc: 'Komposisi produk editorial, ruang negatif rapi, dan tipografi tajam untuk promo maupun event.'
  },
  {
    icon: Palette,
    iconBg: 'bg-amber-400/15 border-amber-400/25 text-amber-300',
    title: 'Color Grading & Look Consistency',
    desc: 'Menyelaraskan mood warna antar shot agar identitas brand terasa konsisten dari awal hingga akhir.'
  },
  {
    icon: AudioWaveform,
    iconBg: 'bg-emerald-400/15 border-emerald-400/25 text-emerald-300',
    title: 'Sound Design & Motion Text',
    desc: 'Efek suara tersinkronisasi, balancing volume bebas clipping, dan subtitle dinamis yang terbaca.'
  }
];

export default function Skills() {
  return (
    <section id="keahlian" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Glowing Showcase Card */}
        <div className="lg:col-span-6 min-w-0 reveal-left">
          <div className="glow-frame glow-frame-live">
            <div className="rounded-[1.45rem] bg-[#0e1118] p-4 sm:p-6 lg:p-7 relative overflow-hidden">
              <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-sky-500/15 blur-3xl" />

              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="font-display text-lg font-semibold text-white">Creative Toolkit</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[11px] font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span>Dipakai tiap hari</span>
                </span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="rounded-xl border border-white/10 bg-[#141824] p-3.5 shadow-lg">
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 min-w-0 truncate text-[11px] text-gray-400 font-mono" title="timeline_iklan_30s.mp4">timeline_iklan_30s.mp4</span>
                  </div>
                  <div className="timeline-track-box space-y-2 py-1 px-0.5 rounded-lg">
                    <span className="timeline-playhead" aria-hidden="true" />
                    <div className="flex gap-1.5 h-3.5">
                      <div className="w-1/5 rounded bg-pink-500/75 tl-clip-1" title="Hook" />
                      <div className="w-2/5 rounded bg-sky-400/70 tl-clip-2" title="Produk & Demo" />
                      <div className="w-1/5 rounded bg-violet-400/70 tl-clip-3" title="Benefit" />
                      <div className="w-1/5 rounded bg-emerald-400/75 tl-clip-4" title="CTA" />
                    </div>
                    <div className="flex items-center justify-between gap-0.5 h-3 px-0.5 rounded bg-amber-400/10" aria-hidden="true">
                      {WAVE_DELAYS.map((delay, idx) => (
                        <span key={idx} className="audio-bar" style={{ animationDelay: delay }} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="mini-float-1 rounded-xl border border-white/10 bg-[#141824] p-3 hover:border-sky-400/40 transition-colors">
                    <div className="text-[10px] uppercase tracking-wider text-sky-400 font-semibold mb-1">
                      Poster System
                    </div>
                    <div className="text-xs text-gray-200 font-medium">Grid · Hierarki · Zona Aman</div>
                  </div>
                  <div className="mini-float-2 rounded-xl border border-white/10 bg-[#141824] p-3 hover:border-emerald-400/40 transition-colors">
                    <div className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold mb-1">
                      Quality Control
                    </div>
                    <div className="text-xs text-gray-200 font-medium">Audio · Warna · Tajam</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-4 border-t border-white/10 text-xs">
                <span className="min-w-0 text-gray-400">Siap disesuaikan untuk Reels, TikTok, Feed &amp; Cetak</span>
                <a href="#karya" className="inline-flex min-h-11 items-center text-sky-300 hover:text-sky-200 font-medium shrink-0">
                  Lihat karya →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Skills List */}
        <div className="lg:col-span-6 min-w-0 reveal-right">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400 mb-2">Keahlian</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-6">
            Yang saya kerjakan{' '}
            <span className="font-serif italic font-normal text-amber-300">setiap hari.</span>
          </h2>

          <div className="space-y-3.5 mb-7">
            {SKILLS.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.title}
                  className="skill-card reveal flex items-start gap-3.5 p-3.5 rounded-2xl liquid-glass"
                  style={{ '--reveal-delay': `${idx * 90}ms` }}
                >
                  <div className={`skill-icon w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${skill.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white">{skill.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{skill.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href="#karya"
            className="motion-button inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0b0d12] hover:bg-gray-200 text-sm font-semibold transition-colors"
          >
            <span>Lihat semua karya</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
