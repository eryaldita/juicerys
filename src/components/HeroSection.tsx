"use client";

import { useState, useEffect } from "react";

interface FlavorTheme {
  id: string;
  name: string;
  shortName: string;
  volume: string;
  emoji: string;
  imagePath: string;
  bgGradient: string;
  radialGlow: string;
  buttonBg: string;
  accentText: string;
  canGradient: string;
}

const FLAVOR_THEMES: FlavorTheme[] = [
  {
    id: "strawberry",
    name: "Strawberry Juice",
    shortName: "STRAWBERRY",
    volume: "350ml",
    emoji: "🍓",
    imagePath: "/images/can-strawberry.png",
    bgGradient: "from-[#F43F6E] via-[#FB7185] to-[#FFB3C6]",
    radialGlow: "bg-[#FFE5EC]/60",
    buttonBg: "bg-[#881337] hover:bg-[#6B0F2B]",
    accentText: "text-[#881337]",
    canGradient: "from-[#E11D48] via-[#F43F5E] to-[#FDA4AF]",
  },
  {
    id: "avocado",
    name: "Avocado Juice",
    shortName: "AVOCADO",
    volume: "350ml",
    emoji: "🥑",
    imagePath: "/images/can-avocado.png",
    bgGradient: "from-[#5A8F29] via-[#8BC34A] to-[#D4EC9E]",
    radialGlow: "bg-[#F4FCE3]/60",
    buttonBg: "bg-[#2F5211] hover:bg-[#223C0C]",
    accentText: "text-[#2F5211]",
    canGradient: "from-[#4D7C0F] via-[#65A30D] to-[#BEF264]",
  },
  {
    id: "orange",
    name: "Orange Juice",
    shortName: "ORANGE",
    volume: "350ml",
    emoji: "🍊",
    imagePath: "/images/can-orange.png",
    bgGradient: "from-[#EA580C] via-[#FB923C] to-[#FED7AA]",
    radialGlow: "bg-[#FFF7ED]/65",
    buttonBg: "bg-[#9A3412] hover:bg-[#7C2D12]",
    accentText: "text-[#9A3412]",
    canGradient: "from-[#EA580C] via-[#F97316] to-[#FDBA74]",
  },
  {
    id: "apple",
    name: "Apple Juice",
    shortName: "APPLE",
    volume: "350ml",
    emoji: "🍎",
    imagePath: "/images/can-apple.png",
    bgGradient: "from-[#D9264B] via-[#F45B74] to-[#FECDD3]",
    radialGlow: "bg-[#FFF1F2]/60",
    buttonBg: "bg-[#881337] hover:bg-[#6B0F2B]",
    accentText: "text-[#881337]",
    canGradient: "from-[#BE123C] via-[#E11D48] to-[#FDA4AF]",
  },
  {
    id: "mango",
    name: "Mango Juice",
    shortName: "MANGO",
    volume: "350ml",
    emoji: "🥭",
    imagePath: "/images/can-mango.png",
    bgGradient: "from-[#E5980A] via-[#FACC15] to-[#FEF08A]",
    radialGlow: "bg-[#FEFCE8]/70",
    buttonBg: "bg-[#92400E] hover:bg-[#78350F]",
    accentText: "text-[#92400E]",
    canGradient: "from-[#D97706] via-[#F59E0B] to-[#FDE047]",
  },
  {
    id: "guava",
    name: "Guava Juice",
    shortName: "GUAVA",
    volume: "350ml",
    emoji: "🍈",
    imagePath: "/images/can-guava.png",
    bgGradient: "from-[#DF4D76] via-[#F48AA7] to-[#FAD4DF]",
    radialGlow: "bg-[#FFF0F3]/60",
    buttonBg: "bg-[#831843] hover:bg-[#661133]",
    accentText: "text-[#831843]",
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
        className={`object-contain select-none transition-transform duration-500 ${
          size === "lg"
            ? "w-56 sm:w-72 md:w-80 lg:w-[340px] -rotate-6 hover:rotate-0 drop-shadow-[0_28px_28px_rgba(0,0,0,0.32)]"
            : "w-24 sm:w-28 md:w-32 rotate-6 opacity-90 hover:opacity-100 hover:scale-105 drop-shadow-[0_16px_16px_rgba(0,0,0,0.24)]"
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

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection("next");
      setActiveIndex((prev) => (prev + 1) % FLAVOR_THEMES.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [activeIndex]);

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
      {/* Keyframes Animasi Slide + Loncat + Bayangan + Gelembung */}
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
        @keyframes shadowPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.38;
          }
          50% {
            transform: scale(0.76);
            opacity: 0.18;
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
        .animate-shadow-pulse {
          animation: shadowPulse 2.4s ease-in-out infinite;
        }
        .animate-shadow-pulse-delayed {
          animation: shadowPulse 2.8s ease-in-out 0.6s infinite;
        }
        .glossy-bubble {
          background: radial-gradient(
            circle at 30% 30%,
            rgba(255, 255, 255, 0.75) 0%,
            rgba(255, 255, 255, 0.2) 45%,
            rgba(255, 255, 255, 0.05) 100%
          );
          box-shadow: inset 0 0 12px rgba(255, 255, 255, 0.55);
        }
      `}</style>

      {/* Lapisan Gradasi Radial Halus agar Depth Lebih Terasa */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(255,255,255,0.35),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(0,0,0,0.08),transparent_45%)]" />

      {/* Spotlight Glow di Belakang Kaleng */}
      <div
        className={`pointer-events-none absolute top-1/2 right-[18%] -translate-y-1/2 w-[380px] h-[380px] rounded-full blur-3xl transition-colors duration-700 ${activeFlavor.radialGlow}`}
      />

      {/* Gelembung Glossy Mengambang */}
      <div className="pointer-events-none absolute top-14 right-12 w-16 h-16 rounded-full border border-white/40 glossy-bubble animate-float-bounce-delayed" />
      <div className="pointer-events-none absolute top-1/3 left-[46%] w-7 h-7 rounded-full border border-white/45 glossy-bubble animate-float-bounce" />
      <div className="pointer-events-none absolute bottom-44 left-[49%] w-11 h-11 rounded-full border border-white/40 glossy-bubble animate-float-bounce-delayed" />
      <div className="pointer-events-none absolute top-24 right-[38%] w-5 h-5 rounded-full border border-white/50 glossy-bubble animate-float-bounce" />
      <div className="pointer-events-none absolute bottom-52 right-16 w-8 h-8 rounded-full border border-white/35 glossy-bubble animate-float-bounce" />

      {/* Watermark Outline Tipis di Belakang Kaleng */}
      <div
        key={`wm-${activeFlavor.id}`}
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-6 sm:right-14 top-1/3 z-0 overflow-hidden"
      >
        <span
          className="text-[56px] sm:text-[84px] lg:text-[104px] font-black tracking-widest text-transparent leading-none uppercase"
          style={{ WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.28)" }}
        >
          {activeFlavor.shortName}
        </span>
      </div>

      {/* Lapisan Double Wave di Bagian Bawah */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 leading-none">
        {/* Wave Belakang Translucent */}
        <svg
          viewBox="0 0 1440 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-36 sm:h-48 md:h-56 object-cover absolute bottom-0 inset-x-0"
          preserveAspectRatio="none"
        >
          <path
            d="M0,105 C260,190 480,25 780,105 C1060,180 1260,120 1440,65 L1440,240 L0,240 Z"
            fill="rgba(255,255,255,0.45)"
          />
        </svg>
        {/* Wave Depan Putih */}
        <svg
          viewBox="0 0 1440 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-32 sm:h-44 md:h-52 object-cover"
          preserveAspectRatio="none"
        >
          <path
            d="M0,132 C220,220 420,45 720,118 C1020,190 1240,145 1440,88 L1440,240 L0,240 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Konten Utama: Kiri Teks, Kanan Kaleng */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[420px]">
          {/* Kolom Kiri */}
          <div className="lg:col-span-6 space-y-5 text-slate-900">
            {/* Badge Kecil di Atas Judul */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-sm text-xs sm:text-sm font-bold text-slate-800">
              <span>{activeFlavor.emoji}</span>
              <span>100% Buah Alami • Tanpa Pengawet</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight text-[#1E1E1E] drop-shadow-sm">
              Segarkan Harimu
              <br />
              dengan Setiap
              <br />
              Tegukan!
            </h1>

            <p className="text-sm sm:text-base text-slate-900/85 max-w-md leading-relaxed font-medium">
              Dibuat dari bahan pilihan dan diproses secara higienis, setiap
              sajian menghadirkan rasa yang konsisten dan menyegarkan. Pilih
              rasa yang sesuai dan nikmati minuman berkualitas setiap hari.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#produk"
                className={`inline-flex items-center justify-center px-8 py-3 rounded-full text-sm sm:text-base font-bold text-white shadow-lg transition-all transform hover:-translate-y-0.5 ${activeFlavor.buttonBg}`}
              >
                Order Now
              </a>
              <a
                href="#tambah-produk"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm sm:text-base font-bold text-slate-900 bg-white/80 hover:bg-white border border-white/90 backdrop-blur-sm shadow-sm transition-all"
              >
                + Tambah Produk
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Kaleng Utama + Preview Kaleng Berikutnya */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end gap-4 sm:gap-8 relative pt-4 lg:pt-0">
            {/* Kaleng Utama + Bayangan Lantai + Floating Tag */}
            <div
              key={`main-${activeFlavor.id}`}
              className={`relative z-20 flex flex-col items-center ${canAnimationClass}`}
            >
              {/* Floating Tag Segar */}
              <div className="hidden sm:flex items-center gap-1.5 absolute -left-8 top-8 z-30 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-md border border-white text-xs font-extrabold text-slate-800 animate-float-bounce-delayed">
                <span>❄️</span>
                <span>Sajikan Dingin</span>
              </div>

              <div className="animate-float-bounce">
                <CanVisual flavor={activeFlavor} size="lg" />
              </div>

              {/* Bayangan Oval di Bawah Kaleng Utama */}
              <div className="w-40 sm:w-52 h-6 -mt-3 rounded-full bg-black/45 blur-lg animate-shadow-pulse" />
            </div>

            {/* Preview Kaleng Berikutnya + Bayangan Kecil */}
            <button
              key={`next-${nextFlavor.id}`}
              type="button"
              onClick={handleNext}
              title={`Lihat ${nextFlavor.name}`}
              className={`hidden sm:flex flex-col items-center relative z-10 cursor-pointer focus:outline-none ${canAnimationClass}`}
            >
              <div className="animate-float-bounce-delayed">
                <CanVisual flavor={nextFlavor} size="sm" />
              </div>
              <div className="w-20 h-3.5 -mt-1 rounded-full bg-black/35 blur-md animate-shadow-pulse-delayed" />
            </button>
          </div>
        </div>

        {/* Baris Bawah di Atas Wave Putih */}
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