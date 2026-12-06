export default function ContactFooter() {
  return (
    <footer
      id="kontak"
      className="mt-auto bg-maroon text-cream border-t-4 border-cream-warm"
    >
      {/* Section Kontak dengan aksen Marun & Krem */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-2xl bg-cream text-maroon flex items-center justify-center text-xl shadow">
                🍹
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-cream">
                Juicery&apos;s
              </span>
            </div>
            <p className="text-sm text-cream/85 leading-relaxed">
              UMKM minuman jus buah segar murni pilihan. Menghadirkan nutrisi
              alami yang menyegarkan hari Anda di setiap tegukan.
            </p>
            <div className="pt-1">
              <a
                href="/health"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-cream text-maroon hover:bg-cream-warm transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                Cek Status Server (/health)
              </a>
            </div>
          </div>

          {/* Kartu Alamat */}
          <div className="md:col-span-3 rounded-2xl bg-maroon-dark/70 border border-cream/20 p-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-cream-warm mb-2">
              📍 Alamat Outlet
            </h3>
            <p className="text-sm text-cream/90 leading-relaxed">
              Jl. Buah Segar Nusantara No. 24, Kawasan Kampus Terpadu, Kota
              Bandung, Indonesia 40132
            </p>
          </div>

          {/* Kartu Jam Operasional */}
          <div className="md:col-span-2 rounded-2xl bg-maroon-dark/70 border border-cream/20 p-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-cream-warm mb-2">
              🕒 Jam Buka
            </h3>
            <ul className="text-sm text-cream/90 space-y-1">
              <li>Senin – Jumat: 08.00 – 21.00</li>
              <li>Sabtu – Minggu: 09.00 – 22.00</li>
            </ul>
          </div>

          {/* Kartu Kontak & Media Sosial */}
          <div className="md:col-span-3 rounded-2xl bg-cream text-maroon p-5 shadow-md">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-maroon mb-2.5">
              📱 Kontak &amp; Media Sosial
            </h3>
            <ul className="text-sm space-y-1.5 font-medium text-maroon-dark">
              <li>WhatsApp: 0812-3456-7890</li>
              <li>Instagram: @juicerys.id</li>
              <li>TikTok: @juicerys.fresh</li>
              <li>Email: halo@juicerys.id</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bar Bawah Footer (Wajib) */}
      <div className="bg-maroon-dark border-t border-cream/15 py-5 px-4 text-center">
        <p className="text-xs sm:text-sm font-semibold text-cream tracking-wide">
          Dibuat oleh Ery Aldita, NIM 241011700659 — Tugas Cloud Computing,
          di-deploy di Vercel
        </p>
      </div>
    </footer>
  );
}
