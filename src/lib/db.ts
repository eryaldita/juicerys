import { Pool } from "pg";

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

const INITIAL_PRODUCTS: Array<{
  name: string;
  price: number;
  description: string;
  image_url?: string | null;
}> = [
  {
    name: "Strawberry Juice",
    price: 10000,
    description:
      "Perpaduan stroberi merah segar pilihan kaya vitamin C dengan sensasi manis-asam alami yang menyegarkan.",
    image_url: null,
  },
  {
    name: "Orange Juice",
    price: 10000,
    description:
      "Perasan jeruk manis murni 100% buah asli tanpa pengawet, bantu jaga daya tahan tubuh sepanjang hari.",
    image_url: null,
  },
  {
    name: "Guava Juice",
    price: 10000,
    description:
      "Jus jambu biji merah lembut dan kental, kaya serat serta antioksidan alami untuk kesegaran maksimal.",
    image_url: null,
  },
  {
    name: "Avocado Juice",
    price: 10000,
    description:
      "Jus alpukat mentega pilihan bertekstur super creamy, lezat, bernutrisi tinggi, dan mengenyangkan.",
    image_url: null,
  },
  {
    name: "Apple Juice",
    price: 10000,
    description:
      "Sari apel merah renyah pilihan dengan rasa manis ringan alami yang menenangkan di setiap tegukan.",
    image_url: null,
  },
  {
    name: "Mango Juice",
    price: 10000,
    description:
      "Jus mangga harum manis matang pohon dengan cita rasa tropis yang kental, manis legit, dan segar.",
    image_url: null,
  },
];

declare global {
  // eslint-disable-next-line no-var
  var __juicerysPgPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __juicerysDbInitialized: boolean | undefined;
}

function getConnectionConfig() {
  const rawUrl =
    process.env.DATABASE_URL_POOLED ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL;

  if (!rawUrl || rawUrl.trim() === "") {
    throw new Error(
      "Environment variable DATABASE_URL (atau POSTGRES_URL) belum diatur."
    );
  }

  const isLocal =
    rawUrl.includes("localhost") || rawUrl.includes("127.0.0.1");
  const isSslDisabled = rawUrl.includes("sslmode=disable");

  if (isLocal || isSslDisabled) {
    return {
      connectionString: rawUrl,
      ssl: false as const,
    };
  }

  // Untuk Neon / Supabase di Vercel: hapus parameter sslmode yang bentrok agar TLS berjalan mulus
  let normalizedUrl = rawUrl;
  try {
    const parsed = new URL(rawUrl);
    parsed.searchParams.delete("sslmode");
    normalizedUrl = parsed.toString();
  } catch {
    normalizedUrl = rawUrl;
  }

  return {
    connectionString: normalizedUrl,
    ssl: {
      rejectUnauthorized: false,
    },
  };
}

export function getPool(): Pool {
  if (!global.__juicerysPgPool) {
    const config = getConnectionConfig();
    global.__juicerysPgPool = new Pool({
      ...config,
      max: 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    });
  }
  return global.__juicerysPgPool;
}

/**
 * Otomatis membuat tabel `products` jika belum ada, menambahkan kolom `image_url`
 * jika belum tersedia, dan mengisi 6 varian jus awal (Rp10.000) saat tabel masih kosong.
 */
export async function ensureProductsTable(): Promise<void> {
  if (global.__juicerysDbInitialized) {
    return;
  }

  const pool = getPool();
  const client = await pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price INTEGER NOT NULL,
        description TEXT,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Pastikan kolom image_url ditambahkan jika tabel sudah pernah dibuat sebelumnya
    await client.query(`
      ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url TEXT;
    `);

    await client.query("BEGIN");
    await client.query("LOCK TABLE products IN SHARE ROW EXCLUSIVE MODE;");

    const countResult = await client.query<{ count: number }>(
      "SELECT COUNT(*)::int AS count FROM products;"
    );

    if (countResult.rows[0].count === 0) {
      for (const item of INITIAL_PRODUCTS) {
        await client.query(
          `INSERT INTO products (name, price, description, image_url) VALUES ($1, $2, $3, $4);`,
          [item.name, item.price, item.description, item.image_url ?? null]
        );
      }
    }

    await client.query("COMMIT");
    global.__juicerysDbInitialized = true;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function getAllProducts(): Promise<Product[]> {
  await ensureProductsTable();
  const pool = getPool();
  const result = await pool.query<Product>(
    `SELECT id, name, price, description, image_url, created_at
     FROM products
     ORDER BY id ASC;`
  );
  return result.rows;
}

export async function createProduct(input: {
  name: string;
  price: number;
  description: string;
  image_url?: string | null;
}): Promise<Product> {
  await ensureProductsTable();
  const pool = getPool();
  const cleanedImageUrl =
    typeof input.image_url === "string" && input.image_url.trim() !== ""
      ? input.image_url.trim()
      : null;

  const result = await pool.query<Product>(
    `INSERT INTO products (name, price, description, image_url)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, price, description, image_url, created_at;`,
    [
      input.name.trim(),
      Math.round(input.price),
      input.description.trim(),
      cleanedImageUrl,
    ]
  );
  return result.rows[0];
}