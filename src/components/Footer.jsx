export default function Footer({ profile }) {
  const fullBrand = `${profile.primary || 'andre'}${profile.suffix || ''}`;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-footerDark relative overflow-hidden pt-16 pb-4">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-12 text-sm [&>*]:min-w-0">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white mb-3 [overflow-wrap:anywhere]">
              {fullBrand.toUpperCase()}
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
              Kumpulan karya animasi 3D, video iklan produk, dan desain poster.
            </p>
          </div>
          <div className="min-w-0 [overflow-wrap:anywhere]">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white mb-3">Navigasi</div>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <a href="#tentang" className="hover:text-white transition-colors">
                  Tentang
                </a>
              </li>
              <li>
                <a href="#keahlian" className="hover:text-white transition-colors">
                  Keahlian
                </a>
              </li>
              <li>
                <a href="#karya" className="hover:text-white transition-colors">
                  Karya
                </a>
              </li>
              <li>
                <a href="#alur" className="hover:text-white transition-colors">
                  Alur Kerja
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-gray-500 border-t border-white/[0.06] pt-5 pb-6">
          <div className="min-w-0 max-w-full [overflow-wrap:anywhere]">
            &copy; <span>{currentYear}</span> <span>{fullBrand}</span>
          </div>
          <div>Portofolio Video Iklan &amp; Poster</div>
        </div>
      </div>

      <div
        id="footerWatermark"
        className="select-none pointer-events-none text-center font-display font-bold tracking-tighter leading-[0.78] text-white/[0.045] whitespace-nowrap -mb-6 sm:-mb-10"
        style={{ fontSize: 'clamp(4.2rem, 16vw, 13.5rem)' }}
      >
        {fullBrand.toLowerCase()}
      </div>
    </footer>
  );
}
