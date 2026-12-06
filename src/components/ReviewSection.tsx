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
    name: "Nadia Putri Maharani",
    role: "Mahasiswi & Pelanggan Setia",
    favorite: "Strawberry Juice",
    comment:
      "Rasanya benar-benar buah asli, bukan sirup! Strawberry Juice di Juicery's segar banget diminum siang hari habis kuliah, harganya juga cuma Rp10.000.",
    avatarBg: "bg-pink-500",
    initials: "NP",
  },
  {
    id: 2,
    name: "Rizky Pratama Wijaya",
    role: "Pekerja Kantoran",
    favorite: "Avocado Juice",
    comment:
      "Avocado Juice-nya super kental dan creamy! Porsinya pas buat ganjal perut sore hari dan kemasannya rapi serta higienis. Recommended banget!",
    avatarBg: "bg-emerald-600",
    initials: "RP",
  },
  {
    id: 3,
    name: "Siti Aisyah Rahma",
    role: "Ibu Rumah Tangga",
    favorite: "Mango & Guava Juice",
    comment:
      "Anak-anak di rumah suka banget sama Mango dan Guava Juice dari Juicery's. Manisnya pas alami dari buah matang dan selalu fresh setiap beli.",
    avatarBg: "bg-orange-500",
    initials: "SA",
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
            Cerita jujur dari para pecinta jus segar alami yang sudah merasakan
            kesegaran Juicery&apos;s setiap hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
