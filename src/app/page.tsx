import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductSections from "@/components/ProductSections";
import ReviewSection from "@/components/ReviewSection";
import ContactFooter from "@/components/ContactFooter";
import { getAllProducts, type Product } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: Product[] = [];
  let dbError: string | null = null;

  try {
    products = await getAllProducts();
  } catch (error) {
    dbError =
      error instanceof Error
        ? error.message
        : "Gagal terhubung ke database PostgreSQL.";
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductSections initialProducts={products} initialError={dbError} />
        <ReviewSection />
      </main>
      <ContactFooter />
    </div>
  );
}
