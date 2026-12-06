import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Juicery's — Segarkan Harimu dengan Setiap Tegukan!",
  description:
    "UMKM minuman jus buah segar alami 100% buah pilihan: Strawberry, Avocado, Orange, Apple, Mango, Guava, dan varian spesial lainnya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col selection:bg-rose-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
