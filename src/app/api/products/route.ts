import { NextRequest, NextResponse } from "next/server";
import { createProduct, getAllProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

function isValidImageUrl(value: string): boolean {
  if (value.startsWith("data:image/")) {
    return true;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const products = await getAllProducts();
    return NextResponse.json(
      {
        products,
        total: products.length,
      },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Gagal mengambil daftar produk dari database.";

    return NextResponse.json(
      {
        error: message,
        products: [],
        total: 0,
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const rawPrice = Number(body?.price);
    const description =
      typeof body?.description === "string" ? body.description.trim() : "";
    const rawImageUrl =
      typeof body?.image_url === "string" ? body.image_url.trim() : "";

    if (!name) {
      return NextResponse.json(
        { error: "Nama produk wajib diisi." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(rawPrice) || rawPrice <= 0) {
      return NextResponse.json(
        { error: "Harga produk harus berupa angka lebih dari Rp0." },
        { status: 400 }
      );
    }

    if (!description) {
      return NextResponse.json(
        { error: "Deskripsi singkat produk wajib diisi." },
        { status: 400 }
      );
    }

    if (rawImageUrl && !isValidImageUrl(rawImageUrl)) {
      return NextResponse.json(
        {
          error:
            "Format gambar tidak valid. Gunakan link http(s):// atau upload file gambar.",
        },
        { status: 400 }
      );
    }

    const newProduct = await createProduct({
      name,
      price: rawPrice,
      description,
      image_url: rawImageUrl || null,
    });

    return NextResponse.json(
      {
        message: "Produk berhasil ditambahkan.",
        product: newProduct,
      },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Gagal menyimpan produk ke database.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}