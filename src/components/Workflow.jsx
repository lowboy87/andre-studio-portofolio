import { CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    num: 1,
    badgeClass: 'bg-sky-400/15 border-sky-400/30 text-sky-300',
    title: 'Brief, Tujuan & Audiens',
    desc: 'Menetapkan produk, target penonton, platform (Reels, TikTok, Feed, Cetak), serta pesan utama sebelum produksi dimulai.',
    status: 'Terarah'
  },
  {
    num: 2,
    badgeClass: 'bg-pink-400/15 border-pink-400/30 text-pink-300',
    title: 'Konsep, Hook & Visual Bible',
    desc: 'Menentukan arah warna, tipografi, mood pencahayaan, dan hook 1–3 detik agar konsisten di seluruh video maupun poster.',
    status: 'Konsisten'
  },
  {
    num: 3,
    badgeClass: 'bg-amber-400/15 border-amber-400/30 text-amber-300',
    title: 'Editing, Motion & Layout Poster',
    desc: 'Eksekusi cut ritmis, sound design, color grading, serta tata letak poster yang siap dibaca jelas di layar ponsel.',
    status: 'Presisi'
  },
  {
    num: 4,
    badgeClass: 'bg-emerald-400/15 border-emerald-400/30 text-emerald-300',
    title: 'Quality Control & Ekspor Final',
    desc: 'Cek ulang zona aman UI, ejaan teks, keseimbangan audio, dan resolusi ekspor sesuai spesifikasi platform tujuan.',
    status: 'Siap Tayang'
  }
];

export default function Workflow() {
  return (
    <section id="alur" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 reveal">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400 mb-2">Alur Produksi</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Perjalanan dari brief ke{' '}
          <span className="font-serif italic font-normal text-sky-300">layar.</span>
        </h2>
      </div>

      <div className="space-y-4">
        {STEPS.map((step, i) => (
          <div
            key={step.num}
            className="workflow-card nested-frame reveal"
            style={{ '--reveal-delay': `${i * 90}ms` }}
          >
            <div className="nested-inner p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className={`workflow-number w-9 h-9 rounded-full border font-display font-bold text-sm flex items-center justify-center shrink-0 ${step.badgeClass}`}>
                {step.num}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 mt-0.5">{step.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300 shrink-0">
                <CheckCircle2 className="w-4 h-4" />
                {step.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
