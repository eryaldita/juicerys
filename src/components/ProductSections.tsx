"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/db";

interface StorefrontProps {
  initialProducts: Product[];
  initialError?: string | null;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getFruitVisual(name: string): {
  emoji: string;
  accentBg: string;
  badgeText: string;
  borderHover: string;
} {
  const lower = name.toLowerCase();
  if (lower.includes("strawberry") || lower.includes("stroberi")) {
    return {
      emoji: "🍓",
      accentBg: "from-pink-500 to-rose-400",
      badgeText: "text-pink-700 bg-pink-50 border-pink-200",
      borderHover: "hover:border-pink-300",
    };
  }
  if (lower.includes("avocado") || lower.includes("alpukat")) {
    return {
      emoji: "🥑",
      accentBg: "from-emerald-600 to-lime-500",
      badgeText: "text-emerald-700 bg-emerald-50 border-emerald-200",
      borderHover: "hover:border-emerald-300",
    };
  }
  if (lower.includes("orange") || lower.includes("jeruk")) {
    return {
      emoji: "🍊",
      accentBg: "from-orange-500 to-amber-400",
      badgeText: "text-orange-700 bg-orange-50 border-orange-200",
      borderHover: "hover:border-orange-300",
    };
  }
  if (lower.includes("apple") || lower.includes("apel")) {
    return {
      emoji: "🍎",
      accentBg: "from-red-600 to-rose-500",
      badgeText: "text-red-700 bg-red-50 border-red-200",
      borderHover: "hover:border-red-300",
    };
  }
  if (lower.includes("mango") || lower.includes("mangga")) {
    return {
      emoji: "🥭",
      accentBg: "from-amber-400 to-yellow-500",
      badgeText: "text-amber-800 bg-amber-50 border-amber-200",
      borderHover: "hover:border-amber-300",
    };
  }
  if (lower.includes("guava") || lower.includes("jambu")) {
    return {
      emoji: "🍈",
      accentBg: "from-pink-500 to-emerald-500",
      badgeText: "text-rose-700 bg-rose-50 border-emerald-200",
      borderHover: "hover:border-emerald-300",
    };
  }
  return {
    emoji: "🍹",
    accentBg: "from-rose-500 to-orange-400",
    badgeText: "text-rose-700 bg-rose-50 border-rose-200",
    borderHover: "hover:border-rose-300",
  };
}

export default function ProductSections({
  initialProducts,
  initialError = null,
}: StorefrontProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [dbError, setDbError] = useState<string | null>(initialError);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // State Formulir Tambah Produk
  const [name, setName] = useState("");
  const [price, setPrice] = useState("10000");
  const [description, setDescription] = useState("");

  // State Gambar (Link atau Upload File)
  const [imageMode, setImageMode] = useState<"url" | "file">("url");
  const [imageUrl, setImageUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [imageError, setImageError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function handleSwitchImageMode(mode: "url" | "file") {
    setImageMode(mode);
    setImageUrl("");
    setFileName("");
    setImageError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    setImageError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setImageUrl("");
      setFileName("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setImageError("File harus berupa gambar (JPG, PNG, WEBP, dll).");
      e.target.value = "";
      return;
    }

    // Batasi 1.5MB agar aman dari batas payload API Vercel (4.5MB)
    const maxSizeBytes = 1.5 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setImageError("Ukuran gambar maksimal 1,5 MB agar cepat dimuat.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
        setFileName(file.name);
      }
    };
    reader.onerror = () => {
      setImageError("Gagal membaca file gambar. Silakan coba lagi.");
    };
    reader.readAsDataURL(file);
  }

  function clearImage() {
    setImageUrl("");
    setFileName("");
    setImageError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function refreshProducts() {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal memuat ulang produk.");
      }
      setProducts(data.products || []);
      setDbError(null);
    } catch (err) {
      setDbError(
        err instanceof Error ? err.message : "Koneksi database bermasalah."
      );
    } finally {
      setIsRefreshing(false);
    }
  }

  async function handleAddProduct(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormFeedback(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          price: Number(price),
          description,
          image_url: imageUrl.trim() || null,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gagal menyimpan produk baru.");
      }

      // Reset form & perbarui daftar produk secara langsung
      setName("");
      setPrice("10000");
      setDescription("");
      clearImage();
      setFormFeedback({
        type: "success",
        message: `Berhasil! "${result.product.name}" telah disimpan ke database PostgreSQL.`,
      });

      await refreshProducts();
      router.refresh();
    } catch (err) {
      setFormFeedback({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat menyimpan produk.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {/* SECTION KATALOG PRODUK */}
      <section id="produk" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-rose-100 text-rose-700 mb-3">
                Menu Segar Hari Ini
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Katalog Produk Juicery&apos;s
              </h2>
              <p className="text-slate-600 mt-2 max-w-xl">
                Seluruh daftar minuman jus di bawah ini diambil secara real-time
                langsung dari database PostgreSQL.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Total Produk: {products.length} Varian</span>
              </div>
              <button
                type="button"
                onClick={refreshProducts}
                disabled={isRefreshing}
                className="px-4 py-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors disabled:opacity-50"
              >
                {isRefreshing ? "Memuat..." : "↻ Muat Ulang"}
              </button>
            </div>
          </div>

          {/* Info Error Database bila DATABASE_URL belum diisi */}
          {dbError && (
            <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-900">
              <p className="font-bold text-sm sm:text-base flex items-center gap-2">
                <span>⚠️ Database PostgreSQL Belum Terhubung</span>
              </p>
              <p className="text-xs sm:text-sm mt-1 text-amber-800">
                Detail: <code className="font-mono">{dbError}</code>. Pastikan
                variabel{" "}
                <code className="font-mono font-bold">DATABASE_URL</code> sudah
                diatur pada <code className="font-mono">.env.local</code> atau
                pengaturan Environment Variables di Vercel.
              </p>
            </div>
          )}

          {/* Grid Kartu Produk */}
          {products.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-4xl mb-3">🍹</p>
              <h3 className="text-lg font-bold text-slate-800">
                Belum Ada Produk Ditampilkan
              </h3>
              <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                Hubungkan database PostgreSQL atau tambahkan varian baru melalui
                formulir di bawah untuk menampilkan katalog jus segar.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => {
                const visual = getFruitVisual(product.name);
                return (
                  <article
                    key={product.id}
                    className={`group bg-white rounded-3xl border border-slate-200/80 ${visual.borderHover} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col`}
                  >
                    {/* Header: Gambar Produk (jika ada) atau Gradien + Emoji */}
                    {product.image_url ? (
                      <div className="h-44 relative overflow-hidden bg-slate-100">
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 right-3 text-xs font-bold uppercase tracking-wider text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                          Fresh Cup #{product.id}
                        </span>
                      </div>
                    ) : (
                      <div
                        className={`h-28 bg-gradient-to-r ${visual.accentBg} p-5 flex items-center justify-between text-white relative overflow-hidden`}
                      >
                        <div className="w-14 h-14 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform">
                          {visual.emoji}
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full">
                          Fresh Cup #{product.id}
                        </span>
                      </div>
                    )}

                    {/* Konten Produk */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                            {product.name}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed mb-5">
                          {product.description ||
                            "Jus buah segar murni pilihan khas Juicery's."}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="block text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                            Harga Spesial
                          </span>
                          <span className="text-xl font-extrabold text-rose-600">
                            {formatRupiah(product.price)}
                          </span>
                        </div>
                        <span
                          className={`text-xs font-bold px-3 py-1.5 rounded-full border ${visual.badgeText}`}
                        >
                          Tersedia Segar
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION FORMULIR TAMBAH PRODUK */}
      <section
        id="tambah-produk"
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-rose-50/70 via-orange-50/50 to-amber-50/40 border-y border-rose-100"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-orange-100 text-orange-700 mb-3">
              Kelola Katalog Tanpa Ribet
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Tambah Varian Produk Baru
            </h2>
            <p className="text-slate-600 mt-2">
              Tambahkan menu jus baru langsung ke database PostgreSQL dan lihat
              hasilnya tampil otomatis di katalog atas.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg border border-rose-100 p-6 sm:p-9">
            <form onSubmit={handleAddProduct} className="space-y-5">
              {/* Field 1: Nama Produk */}
              <div>
                <label
                  htmlFor="product-name"
                  className="block text-sm font-bold text-slate-800 mb-1.5"
                >
                  Nama Produk <span className="text-rose-500">*</span>
                </label>
                <input
                  id="product-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Strawberry Juice"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 focus:outline-none transition"
                />
              </div>

              {/* Field 2: Harga (Rp) */}
              <div>
                <label
                  htmlFor="product-price"
                  className="block text-sm font-bold text-slate-800 mb-1.5"
                >
                  Harga (Rp) <span className="text-rose-500">*</span>
                </label>
                <input
                  id="product-price"
                  type="number"
                  min={1000}
                  step={500}
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Contoh: 10000"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 focus:outline-none transition"
                />
              </div>

              {/* Field 3: Gambar Produk (Link URL atau Upload File) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-bold text-slate-800">
                    Gambar Produk{" "}
                    <span className="text-xs font-normal text-slate-400">
                      (Opsional)
                    </span>
                  </label>

                  {/* Toggle Link vs File */}
                  <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => handleSwitchImageMode("url")}
                      className={`px-3 py-1.5 rounded-lg transition ${
                        imageMode === "url"
                          ? "bg-white text-rose-600 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      🔗 Link URL
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSwitchImageMode("file")}
                      className={`px-3 py-1.5 rounded-lg transition ${
                        imageMode === "file"
                          ? "bg-white text-rose-600 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      📁 Upload File
                    </button>
                  </div>
                </div>

                {imageMode === "url" ? (
                  <input
                    id="product-image-url"
                    type="url"
                    value={imageUrl}
                    onChange={(e) => {
                      setImageError(null);
                      setImageUrl(e.target.value);
                    }}
                    placeholder="https://contoh.com/gambar-jus.jpg"
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 focus:outline-none transition"
                  />
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
                    <input
                      ref={fileInputRef}
                      id="product-image-file"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-rose-100 file:text-rose-700 hover:file:bg-rose-200 cursor-pointer"
                    />
                    <p className="text-xs text-slate-500 mt-2">
                      Format: JPG, PNG, atau WEBP (maksimal 1,5 MB).
                      {fileName && (
                        <span className="ml-1 font-semibold text-slate-700">
                          Terpilih: {fileName}
                        </span>
                      )}
                    </p>
                  </div>
                )}

                {imageError && (
                  <p className="text-xs font-semibold text-red-600 mt-2">
                    ⚠️ {imageError}
                  </p>
                )}

                {/* Pratinjau Gambar */}
                {imageUrl && (
                  <div className="mt-3 relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                    <img
                      src={imageUrl}
                      alt="Pratinjau gambar produk"
                      onError={() =>
                        setImageError(
                          "Gambar gagal dimuat. Periksa kembali link URL-nya."
                        )
                      }
                      className="w-full h-44 object-cover"
                    />
                    <button
                      type="button"
                      onClick={clearImage}
                      className="absolute top-2.5 right-2.5 px-3 py-1 rounded-full bg-black/65 hover:bg-black/80 text-white text-xs font-bold transition"
                    >
                      ✕ Hapus Gambar
                    </button>
                  </div>
                )}
              </div>

              {/* Field 4: Deskripsi */}
              <div>
                <label
                  htmlFor="product-description"
                  className="block text-sm font-bold text-slate-800 mb-1.5"
                >
                  Deskripsi <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="product-description"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan keterangan singkat kesegaran dan manfaat jus..."
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 focus:outline-none transition resize-none"
                />
              </div>

              {/* Notifikasi Status Simpan */}
              {formFeedback && (
                <div
                  className={`rounded-2xl p-4 text-sm font-semibold ${
                    formFeedback.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {formFeedback.type === "success" ? "✅ " : "❌ "}
                  {formFeedback.message}
                </div>
              )}

              {/* Tombol Simpan Produk */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-2xl font-extrabold text-white bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 hover:from-rose-600 hover:via-orange-600 hover:to-amber-600 shadow-md hover:shadow-lg transition-all disabled:opacity-60"
              >
                {isSubmitting ? "Menyimpan ke Database..." : "Simpan Produk"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}