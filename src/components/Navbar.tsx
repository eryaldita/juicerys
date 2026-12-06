"use client";

import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Produk", href: "#produk" },
  { label: "Tambah Produk", href: "#tambah-produk" },
  { label: "Review", href: "#review" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo Juicery's */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 via-orange-400 to-amber-400 flex items-center justify-center text-white text-xl shadow-md group-hover:scale-105 transition-transform">
            🍹
          </span>
          <div className="leading-tight">
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-rose-600 via-orange-500 to-emerald-600 bg-clip-text text-transparent">
              Juicery&apos;s
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Fresh Fruit Bar
            </span>
          </div>
        </a>

        {/* Menu Navigasi Desktop */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-full text-sm font-semibold text-slate-700 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#produk"
            className="ml-2 px-4 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 shadow-sm transition-all"
          >
            Lihat Menu
          </a>
        </nav>

        {/* Tombol Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu Navigasi"
          className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-rose-50 focus:outline-none"
        >
          {mobileOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <nav className="md:hidden bg-white border-t border-rose-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-600 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
