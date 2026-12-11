interface ReviewItem {
  id: number;
  name: string;
  role: string;
  favorite: string;
  comment: string;
  avatarBg: string;
  initials: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: 1,
    name: "Aulia Rahmawati",
    role: "Mahasiswi",
    favorite: "Orange Juice",
    comment:
      "Paling suka sama Orange Juice-nya! Rasanya murni perasan jeruk asli, nggak bikin serik di tenggorokan, dan segar banget diminum siang-siang pas lagi nugas. Harganya juga sangat sepadan dengan kualitasnya.",
    avatarBg: "bg-orange-500",
    initials: "AR",
  },
  {
    id: 2,
    name: "Dimas Saputra",
    role: "Pekerja Kantoran",
    favorite: "Avocado Juice",
    comment:
      "Avocado Juice di Juicery's beneran kental dan creamy tanpa terasa enek. Kemasannya praktis, rapi, dan higienis, jadi gampang banget dibawa ke kantor buat booster energi sore hari.",
    avatarBg: "bg-emerald-600",
    initials: "DS",
  },
  {
    id: 3,
    name: "Rina Kusuma",
    role: "Ibu Rumah Tangga",
    favorite: "Mango & Guava Juice",
    comment:
      "Selalu langganan Mango dan Guava Juice buat stok di rumah. Manisnya pas dari buah matang pilihan, bukan rasa sirup buatan. Anak-anak suka banget dan kesegarannya selalu konsisten.",
    avatarBg: "bg-pink-500",
    initials: "RK",
  },
  {
    id: 4,
    name: "Fajar Nugroho",
    role: "Mahasiswa",
    favorite: "Apple Juice",
    comment:
      "Apple Juice-nya segar banget dan rasa manisnya ringan alami. Cocok banget diminum dingin setelah olahraga atau aktivitas seharian di kampus!",
    avatarBg: "bg-rose-600",
    initials: "FN",
  },
];

export default function ReviewSection() {
  return (
    <section id="review" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-100 text-amber-800 mb-3">
            100% Pelanggan Puas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Review Pelanggan Juicery&apos;s
          </h2>
          <p className="text-slate-600 mt-2">
            Testimoni asli dari para pelanggan yang rutin menikmati kesegaran
            jus buah murni Juicery&apos;s setiap hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Rating Bintang 5 */}
                <div
                  className="flex items-center gap-1 text-amber-400 text-lg mb-4"
                  aria-label="Rating 5 dari 5 bintang"
                >
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span className="ml-2 text-xs font-bold text-slate-500">
                    5.0
                  </span>
                </div>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-6">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                <div
                  className={`w-11 h-11 rounded-full ${review.avatarBg} text-white font-extrabold text-sm flex items-center justify-center shrink-0`}
                >
                  {review.initials}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    {review.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {review.role} • Favorit:{" "}
                    <span className="font-semibold text-rose-600">
                      {review.favorite}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}