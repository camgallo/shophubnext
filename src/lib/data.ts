import { asc, count, eq } from "drizzle-orm";

import { db, isDatabaseConfigured } from "@/db";
import {
  categories as categoriesTable,
  newsletterSubscribers,
  productInterests,
  products as productsTable,
} from "@/db/schema";
import {
  catalogCategories,
  catalogProducts,
  type CatalogCategory,
  type CatalogProduct,
  type CategoryIconKey,
} from "@/lib/catalog";

export type ProductSort = "curadoria" | "preco-asc" | "preco-desc" | "avaliacao" | "desconto";

export type ProductQuery = {
  category?: string;
  q?: string;
  sort?: ProductSort;
  limit?: number;
};

let seedPromise: Promise<void> | null = null;

async function seedCatalog(): Promise<void> {
  try {
    await db
      .insert(categoriesTable)
      .values(
        catalogCategories.map((category) => ({
          slug: category.slug,
          name: category.name,
          tagline: category.tagline,
          description: category.description,
          imageUrl: category.imageUrl,
          icon: category.icon,
          sortOrder: category.sortOrder,
        })),
      )
      .onConflictDoNothing();

    await db
      .insert(productsTable)
      .values(
        catalogProducts.map((product) => ({
          slug: product.slug,
          name: product.name,
          tagline: product.tagline,
          description: product.description,
          categorySlug: product.categorySlug,
          priceCents: product.priceCents,
          originalPriceCents: product.originalPriceCents,
          installments: product.installments,
          rating: product.rating,
          reviewCount: product.reviewCount,
          soldCount: product.soldCount,
          imageUrl: product.imageUrl,
          gallery: product.gallery,
          badges: product.badges,
          highlights: product.highlights,
          specs: product.specs,
          curatorNote: product.curatorNote,
          coupon: product.coupon,
          freeShipping: product.freeShipping,
          featured: product.featured,
          editorPick: product.editorPick,
          shopeeUrl: product.shopeeUrl,
          sortOrder: product.sortOrder,
        })),
      )
      .onConflictDoNothing();
  } catch (error) {
    console.warn("[curadoria] catálogo em modo estático:", (error as Error).message);
  }
}

async function ensureSeeded(): Promise<void> {
  seedPromise ??= seedCatalog();
  await seedPromise;
}

export async function getCategories(): Promise<CatalogCategory[]> {
  await ensureSeeded();
  try {
    const rows = await db
      .select()
      .from(categoriesTable)
      .orderBy(asc(categoriesTable.sortOrder));
    if (!rows.length) return catalogCategories;
    return rows.map((row) => ({
      slug: row.slug,
      name: row.name,
      tagline: row.tagline,
      description: row.description,
      imageUrl: row.imageUrl,
      icon: row.icon as CategoryIconKey,
      sortOrder: row.sortOrder,
    }));
  } catch {
    return catalogCategories;
  }
}

export async function getAllProducts(): Promise<CatalogProduct[]> {
  await ensureSeeded();
  try {
    const rows = await db
      .select()
      .from(productsTable)
      .orderBy(asc(productsTable.sortOrder));
    if (!rows.length) return catalogProducts;
    return rows.map((row) => ({
      slug: row.slug,
      name: row.name,
      tagline: row.tagline,
      description: row.description,
      categorySlug: row.categorySlug,
      priceCents: row.priceCents,
      originalPriceCents: row.originalPriceCents,
      installments: row.installments,
      rating: Number(row.rating),
      reviewCount: row.reviewCount,
      soldCount: row.soldCount,
      imageUrl: row.imageUrl,
      gallery: row.gallery ?? [],
      badges: row.badges ?? [],
      highlights: row.highlights ?? [],
      specs: row.specs ?? [],
      curatorNote: row.curatorNote,
      coupon: row.coupon,
      freeShipping: row.freeShipping,
      featured: row.featured,
      editorPick: row.editorPick,
      shopeeUrl: row.shopeeUrl,
      sortOrder: row.sortOrder,
    }));
  } catch {
    return catalogProducts;
  }
}

export function sortProducts(items: CatalogProduct[], sort: ProductSort = "curadoria") {
  const list = [...items];
  switch (sort) {
    case "preco-asc":
      return list.sort((a, b) => a.priceCents - b.priceCents);
    case "preco-desc":
      return list.sort((a, b) => b.priceCents - a.priceCents);
    case "avaliacao":
      return list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "desconto":
      return list.sort(
        (a, b) =>
          (b.originalPriceCents - b.priceCents) / b.originalPriceCents -
          (a.originalPriceCents - a.priceCents) / a.originalPriceCents,
      );
    default:
      return list.sort((a, b) => a.sortOrder - b.sortOrder);
  }
}

export async function getProducts(query: ProductQuery = {}): Promise<CatalogProduct[]> {
  const all = await getAllProducts();
  const term = query.q?.trim().toLowerCase();

  let items = all;
  if (query.category) {
    items = items.filter((product) => product.categorySlug === query.category);
  }
  if (term) {
    items = items.filter((product) =>
      [product.name, product.tagline, product.description, product.categorySlug]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }

  const sorted = sortProducts(items, query.sort);
  return query.limit ? sorted.slice(0, query.limit) : sorted;
}

export async function getProductBySlug(slug: string): Promise<CatalogProduct | null> {
  const all = await getAllProducts();
  return all.find((product) => product.slug === slug) ?? null;
}

export function getRelatedProducts(
  all: CatalogProduct[],
  current: CatalogProduct,
  limit = 3,
): CatalogProduct[] {
  const sameCategory = all.filter(
    (product) => product.categorySlug === current.categorySlug && product.slug !== current.slug,
  );
  const others = all.filter(
    (product) => product.categorySlug !== current.categorySlug && product.slug !== current.slug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export async function getInterestCount(slug: string): Promise<number> {
  try {
    const rows = await db
      .select({ total: count() })
      .from(productInterests)
      .where(eq(productInterests.productSlug, slug));
    return Number(rows[0]?.total ?? 0);
  } catch {
    return 0;
  }
}

export async function registerInterest(slug: string, kind = "shopee-click"): Promise<number> {
  try {
    await db.insert(productInterests).values({ productSlug: slug, kind });
  } catch (error) {
    console.warn("[curadoria] interesse não registrado:", (error as Error).message);
  }
  return getInterestCount(slug);
}

export async function subscribeToNewsletter(email: string, source = "site") {
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized)) {
    return { ok: false as const, message: "Informe um e-mail válido para receber a curadoria." };
  }
  try {
    const inserted = await db
      .insert(newsletterSubscribers)
      .values({ email: normalized, source })
      .onConflictDoNothing()
      .returning({ id: newsletterSubscribers.id });
    return {
      ok: true as const,
      already: inserted.length === 0,
      message:
        inserted.length === 0
          ? "Você já está na nossa lista — a próxima curadoria chega em breve."
          : "Pronto! Você vai receber os próximos achados antes de todo mundo.",
    };
  } catch {
    return {
      ok: false as const,
      message: isDatabaseConfigured()
        ? "Não conseguimos registrar agora. Tente novamente em instantes."
        : "Newsletter indisponível no modo estático. Configure DATABASE_URL e rode `npx drizzle-kit push` para ativar.",
    };
  }
}
