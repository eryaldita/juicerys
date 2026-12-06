"use client";

import { useState } from "react";

interface FlavorTheme {
  id: string;
  name: string;
  labelColor: string;
  emoji: string;
  tagline: string;
  vitamin: string;
  heroGradient: string;
  cardBg: string;
  badgeStyle: string;
  ctaStyle: string;
  ringStyle: string;
}

const FLAVOR_THEMES: FlavorTheme[] = [
  {
    id: "strawberry",
    name: "Strawberry",
    labelColor: "Merah Muda",
    emoji: "🍓",
    tagline: "Manis-asam stroberi segar pilihan yang bikin mood langsung cerah!",
    vitamin: "Kaya Vitamin C & Antioksidan",
    heroGradient: "from-pink-600 via-rose-500 to-pink-400",
    cardBg: "bg-pink-950/20 border-pink-200/40",
    badgeStyle: "bg-pink-100 text-pink-800",
    ctaStyle: "bg-white text-pink-700 hover:bg-pink-50",
    ringStyle: "ring-white bg-white/25 text-white",
  },
  {
    id: "avocado",
    name: "Avocado",
    labelColor: "Hijau",
    emoji: "🥑",
    tagline: "Alpukat mentega super creamy, mengenyangkan, dan penuh lemak baik.",
    vitamin: "Tinggi Vitamin E, Kalium & Serat",
    heroGradient: "from-emerald-700 via-green-600 to-lime-500",
    cardBg: "bg-emerald-950/20 border-lime-200/40",
    badgeStyle: "bg-lime-100 text-emerald-900",
    ctaStyle: "bg-white text-emerald-800 hover:bg-lime-50",
    ringStyle: "ring-white bg-white/25 text-white",
  },
  {
    id: "orange",
    name: "Orange",
    labelColor: "Oranye",
    emoji: "🍊",
    tagline: "Perasan jeruk murni menyegarkan untuk booster energi harianmu!",
    vitamin: "100% Booster Vitamin C Harian",
    heroGradient: "from-orange-600 via-amber-500 to-orange-400",
    cardBg: "bg-orange-950/20 border-orange-200/40",
    badgeStyle: "bg-orange-100 text-orange-900",
    ctaStyle: "bg-white text-orange-700 hover:bg-orange-50",
    ringStyle: "ring-white bg-white/25 text-white",
  },
  {
    id: "apple",
    name: "Apple",
    labelColor: "Merah",
    emoji: "🍎",
    tagline: "Sari apel merah renyah alami dengan manis ringan yang menenangkan.",
    vitamin: "Kaya Polifenol & Serat Alami",
    heroGradient: "from-red-700 via-red-600 to-rose-500",
    cardBg: "bg-red-950/25 border-red-200/40",
    badgeStyle: "bg-red-100 text-red-900",
    ctaStyle: "bg-white text-red-700 hover:bg-red-50",
    ringStyle: "ring-white bg-white/25 text-white",
  },
  {
    id: "mango",
    name: "Mango",
    labelColor: "Kuning",
    emoji: "🥭",
    tagline: "Harum manis mangga matang pohon dengan sensasi tropis yang legit.",
    vitamin: "Sumber Vitamin A & Beta-Karoten",
    heroGradient: "from-amber-500 via-yellow-500 to-amber-400",
    cardBg: "bg-amber-950/20 border-yellow-100/50",
    badgeStyle: "bg-yellow-100 text-amber-950",
    ctaStyle: "bg-slate-900 text-yellow-300 hover:bg-slate-800",
    ringStyle: "ring-white bg-slate-900/25 text-white",
  },
  {
    id: "guava",
    name: "Guava",
    labelColor: "Pink-Hijau",
    emoji: "🍈",
    tagline: "Perpaduan jambu biji merah lembut & segar alami khas Juicery's!",
    vitamin: "4x Lipat Vitamin C & Likopen",
    heroGradient: "from-pink-600 via-rose-500 to-emerald-500",
    cardBg: "bg-emerald-950/20 border-pink-200/40",
    badgeStyle: "bg-emerald-100 text-pink-800",
    ctaStyle: "bg-white text-rose-700 hover:bg-emerald-50",
    ringStyle: "ring-white bg-white/25 text-white",
  },
];

export default function HeroSection() {
  const [selectedFlavor, setSelectedFlavor] = useState<FlavorTheme>(
    FLAVOR_THEMES[0]
  );

  return (
    <section
      id="home"
      className={`relative overflow-hidden bg-gradient-to-br ${selectedFlavor.heroGradient} text-white transition-all duration-700`}
    >
      {/* Dekorasi Latar */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-black/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Kolom Kiri: Headline, Deskripsi, CTA, & Pemilih Varian */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-xs sm:text-sm font-semibold tracking-wide">
              <span>✨ 100% Buah Segar Pilihan Tanpa Pengawet</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
              Segarkan Harimu dengan Setiap Tegukan!
            </h1>

            <p className="text-base sm:text-lg text-white/95 max-w-2xl leading-relaxed">
              Nikmati kesegaran jus buah asli dari <strong>Juicery&apos;s</strong>{" "}
              yang dibuat langsung setiap hari dari buah matang pilihan. Sehat,
              kaya vitamin alami, dan ramah di kantong mulai{" "}
              <strong>Rp10.000</strong> saja!
            </p>

            {/* Tombol CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#produk"
                className={`px-7 py-3.5 rounded-full font-bold text-base shadow-lg transition-all transform hover:-translate-y-0.5 ${selectedFlavor.ctaStyle}`}
              >
                Lihat Menu 🍹
              </a>
              <a
                href="#tambah-produk"
                className="px-6 py-3.5 rounded-full font-semibold text-base bg-white/15 hover:bg-white/25 border border-white/40 backdrop-blur-sm text-white transition-all"
              >
                + Tambah Produk
              </a>
            </div>

            {/* Pemilih Varian Rasa Interaktif (6 Tema Warna) */}
            <div className="pt-4">
              <p className="text-xs sm:text-sm uppercase tracking-wider font-bold text-white/90 mb-3">
                🎨 Klik Varian Rasa untuk Mengubah Tema Hero ({selectedFlavor.name}{" "}
                — {selectedFlavor.labelColor}):
              </p>
              <div className="flex flex-wrap gap-2.5">
                {FLAVOR_THEMES.map((flavor) => {
                  const isActive = flavor.id === selectedFlavor.id;
                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                        isActive
                          ? `ring-2 ${flavor.ringStyle} scale-105 shadow-md`
                          : "bg-black/15 hover:bg-black/25 text-white/90"
                      }`}
                    >
                      <span className="text-base">{flavor.emoji}</span>
                      <span>{flavor.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Kartu Visual Varian Aktif */}
          <div className="lg:col-span-5">
            <div
              className={`rounded-3xl border backdrop-blur-md p-7 sm:p-8 shadow-2xl transition-all duration-500 ${selectedFlavor.cardBg}`}
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide ${selectedFlavor.badgeStyle}`}
                >
                  Varian Favorit • {selectedFlavor.labelColor}
                </span>
                <span className="text-sm font-bold bg-white/20 px-3 py-1 rounded-full">
                  Rp10.000 / Cup
                </span>
              </div>

              <div className="flex flex-col items-center text-center py-4">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white/25 flex items-center justify-center text-6xl sm:text-7xl shadow-inner mb-5 animate-bounce">
                  {selectedFlavor.emoji}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
                  {selectedFlavor.name} Juice
                </h2>
                <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-5">
                  {selectedFlavor.tagline}
                </p>
                <div className="w-full rounded-2xl bg-white/15 px-4 py-3 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2">
                  <span>🌿</span>
                  <span>{selectedFlavor.vitamin}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
