"use client";

import { useState } from "react";

interface FlavorTheme {
  id: string;
  name: string;
  volume: string;
  emoji: string;
  imagePath: string;
  bgGradient: string;
  buttonBg: string;
  accentText: string;
  canGradient: string;
}

const FLAVOR_THEMES: FlavorTheme[] = [
  {
    id: "strawberry",
    name: "Strawberry Juice",
    volume: "350ml",
    emoji: "🍓",
    imagePath: "/images/can-strawberry.png",
    bgGradient: "from-[#F8B6C8] via-[#FAD0DC] to-[#FCE4EC]",
    buttonBg: "bg-[#8B1E2B] hover:bg-[#701621]",
    accentText: "text-[#8B1E2B]",
    canGradient: "from-[#E11D48] via-[#F43F5E] to-[#FDA4AF]",
  },
  {
    id: "avocado",
    name: "Avocado Juice",
    volume: "350ml",
    emoji: "🥑",
    imagePath: "/images/can-avocado.png",
    bgGradient: "from-[#82A948] via-[#A7C971] to-[#DCECC0]",
    buttonBg: "bg-[#3B5E1A] hover:bg-[#2C4712]",
    accentText: "text-[#3B5E1A]",
    canGradient: "from-[#4D7C0F] via-[#65A30D] to-[#BEF264]",
  },
  {
    id: "orange",
    name: "Orange Juice",
    volume: "350ml",
    emoji: "🍊",
    imagePath: "/images/can-orange.png",
    bgGradient: "from-[#F2912B] via-[#F7B267] to-[#FDE2C4]",
    buttonBg: "bg-[#C2410C] hover:bg-[#9A3412]",
    accentText: "text-[#C2410C]",
    canGradient: "from-[#EA580C] via-[#F97316] to-[#FDBA74]",
  },
  {
    id: "apple",
    name: "Apple Juice",
    volume: "350ml",
    emoji: "🍎",
    imagePath: "/images/can-apple.png",
    bgGradient: "from-[#D94B63] via-[#EA8A9A] to-[#F9D5DC]",
    buttonBg: "bg-[#9F1239] hover:bg-[#881337]",
    accentText: "text-[#9F1239]",
    canGradient: "from-[#BE123C] via-[#E11D48] to-[#FDA4AF]",
  },
  {
    id: "mango",
    name: "Mango Juice",
    volume: "350ml",
    emoji: "🥭",
    imagePath: "/images/can-mango.png",
    bgGradient: "from-[#F2C12E] via-[#F8D870] to-[#FEF2C7]",
    buttonBg: "bg-[#B45309] hover:bg-[#92400E]",
    accentText: "text-[#B45309]",
    canGradient: "from-[#D97706] via-[#F59E0B] to-[#FDE047]",
  },
  {
    id: "guava",
    name: "Guava Juice",
    volume: "350ml",
    emoji: "🍈",
    imagePath: "/images/can-guava.png",
    bgGradient: "from-[#DF758E] via-[#ECA2B4] to-[#F9DCE3]",
    buttonBg: "bg-[#9D174D] hover:bg-[#831843]",
    accentText: "text-[#9D174D]",
    canGradient: "from-[#DB2777] via-[#F472B6] to-[#86EFAC]",
  },
];

function CanVisual({
  flavor,
  size = "lg",
}: {
  flavor: FlavorTheme;
  size?: "lg" | "sm";
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={flavor.imagePath}
        alt={flavor.name}
        onError={() => setImgFailed(true)}
        className={`object-contain drop-shadow-2xl select-none transition-transform duration-500 ${
          size === "lg"
            ? "w-56 sm:w-72 md:w-80 lg:w-[340px] -rotate-6 hover:rotate-0"
            : "w-24 sm:w-28 md:w-32 rotate-6 opacity-90 hover:opacity-100 hover:scale-105"
        }`}
      />
    );
  }

  return (
    <div
      className={`relative rounded-[2.2rem] bg-gradient-to-b ${flavor.canGradient} shadow-2xl border-4 border-white/60 flex flex-col items-center justify-between text-white overflow-hidden select-none transition-transform duration-500 ${
        size === "lg"
          ? "w-48 h-72 sm:w-56 sm:h-80 p-5 -rotate-6 hover:rotate-0"
          : "w-24 h-36 sm:w-28 sm:h-44 p-2.5 rotate-6 opacity-90 hover:opacity-100 hover:scale-105"
      }`}
    >
      <div className="w-4/5 h-2.5 rounded-full bg-gradient-to-r from-slate-200 via-white to-slate-300 shadow-inner" />

      <div className="text-center">
        <p
          className={`font-black tracking-widest uppercase drop-shadow ${
            size === "lg" ? "text-2xl sm:text-3xl" : "text-[10px]"
          }`}
        >
          JUICERY&apos;S
        </p>
        <div
          className={`my-2 drop-shadow-md ${
            size === "lg" ? "text-6xl sm:text-7xl" : "text-3xl"
          }`}
        >
          {flavor.emoji}
        </div>
      </div>

      <div className="w-full bg-white/90 text-slate-800 rounded-xl py-1.5 px-2 text-center shadow-sm">
        <p
          className={`font-extrabold uppercase truncate ${
            size === "lg" ? "text-xs sm:text-sm" : "text-[8px]"
          }`}
        >
          {flavor.name.replace(" Juice", "")}
        </p>
        {size === "lg" && (
          <p className="text-[10px] font-semibold text-slate-500">
            100% BUAH ALAMI
          </p>
        )}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const activeFlavor = FLAVOR_THEMES[activeIndex];
  const nextIndex = (activeIndex + 1) % FLAVOR_THEMES.length;
  const nextFlavor = FLAVOR_THEMES[nextIndex];

  const handlePrev = () => {
    setDirection("prev");
    setActiveIndex(
      (prev) => (prev - 1 + FLAVOR_THEMES.length) % FLAVOR_THEMES.length
    );
  };

  const handleNext = () => {
    setDirection("next");
    setActiveIndex((prev) => (prev + 1) % FLAVOR_THEMES.length);
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? "next" : "prev");
    setActiveIndex(idx);
  };

  const canAnimationClass =
    direction === "next" ? "animate-slide-in-right" : "animate-slide-in-left";

  return (
    <section
      id="home"
      className={`relative overflow-hidden bg-gradient-to-br ${activeFlavor.bgGradient} transition-all duration-700 pt-10 sm:pt-14 pb-24 sm:pb-28`}
    >
      {/* Keyframes Animasi Slide + Loncat Naik-Turun */}
      <style>{`
        @keyframes slideInRight {
          0% {
            opacity: 0;
            transform: translateX(70px) scale(0.92) rotate(4deg);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1) rotate(0deg);
          }
        }
        @keyframes slideInLeft {
          0% {
            opacity: 0;
            transform: translateX(-70px) scale(0.92) rotate(-4deg);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1) rotate(0deg);
          }
        }
        @keyframes fadeSlideUp {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes floatBounce {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-16px);
          }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-fade-slide-up {
          animation: fadeSlideUp 0.35s ease-out both;
        }
        .animate-float-bounce {
          animation: floatBounce 2.4s ease-in-out infinite;
        }
        .animate-float-bounce-delayed {
          animation: floatBounce 2.8s ease-in-out 0.6s infinite;
        }
      `}</style>

      {/* Lapisan Wave Putih di Bagian Bawah */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 leading-none">
        <svg
          viewBox="0 0 1440 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-32 sm:h-44 md:h-52 object-cover"
          preserveAspectRatio="none"
        >
          <path
            d="M0,128 C220,220 420,40 720,115 C1020,190 1240,145 1440,85 L1440,240 L0,240 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Konten Utama: Kiri Teks, Kanan Kaleng */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[420px]">
          {/* Kolom Kiri */}
          <div className="lg:col-span-6 space-y-5 text-slate-900">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight text-[#1E1E1E]">
              Segarkan Harimu
              <br />
              dengan Setiap
              <br />
              Tegukan!
            </h1>

            <p className="text-sm sm:text-base text-slate-800/90 max-w-md leading-relaxed">
              Dibuat dari bahan pilihan dan diproses secara higienis, setiap
              sajian menghadirkan rasa yang konsisten dan menyegarkan. Pilih
              rasa yang sesuai dan nikmati minuman berkualitas setiap hari.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#produk"
                className={`inline-flex items-center justify-center px-8 py-3 rounded-full text-sm sm:text-base font-bold text-white shadow-md transition-all transform hover:-translate-y-0.5 ${activeFlavor.buttonBg}`}
              >
                Order Now
              </a>
              <a
                href="#tambah-produk"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm sm:text-base font-bold text-slate-900 bg-white/70 hover:bg-white border border-slate-900/10 backdrop-blur-sm transition-all"
              >
                + Tambah Produk
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Kaleng Utama + Preview Kaleng Berikutnya */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end gap-4 sm:gap-8 relative pt-4 lg:pt-0">
            {/* Kaleng Utama: Slide di luar, Naik-Turun di dalam */}
            <div
              key={`main-${activeFlavor.id}`}
              className={`relative z-20 ${canAnimationClass}`}
            >
              <div className="animate-float-bounce">
                <CanVisual flavor={activeFlavor} size="lg" />
              </div>
            </div>

            {/* Preview Kaleng Berikutnya: Slide di luar, Naik-Turun dengan jeda di dalam */}
            <button
              key={`next-${nextFlavor.id}`}
              type="button"
              onClick={handleNext}
              title={`Lihat ${nextFlavor.name}`}
              className={`hidden sm:block relative z-10 cursor-pointer focus:outline-none ${canAnimationClass}`}
            >
              <div className="animate-float-bounce-delayed">
                <CanVisual flavor={nextFlavor} size="sm" />
              </div>
            </button>
          </div>
        </div>

        {/* Baris Bawah di Atas Wave Putih: Nama Varian & 350ml di Kiri, Panah Navigasi di Kanan */}
        <div className="mt-10 sm:mt-14 flex items-end justify-between">
          <div key={`label-${activeFlavor.id}`} className="animate-fade-slide-up">
            <p
              className={`text-lg sm:text-xl font-extrabold transition-colors duration-300 ${activeFlavor.accentText}`}
            >
              {activeFlavor.name}
            </p>
            <p className="text-sm sm:text-base italic font-medium text-slate-700">
              {activeFlavor.volume}
            </p>
          </div>

          {/* Indikator Titik + Tombol Panah Kiri/Kanan */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5">
              {FLAVOR_THEMES.map((flavor, idx) => (
                <button
                  key={flavor.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  aria-label={`Pilih ${flavor.name}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-slate-800"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Varian sebelumnya"
                className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 active:scale-95 text-slate-700 flex items-center justify-center shadow-sm transition"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Varian berikutnya"
                className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 active:scale-95 text-slate-700 flex items-center justify-center shadow-sm transition"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}