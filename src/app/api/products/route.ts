import { getCategories, getProducts, type ProductSort } from "@/lib/data";

export const dynamic = "force-dynamic";

const allowedSorts: ProductSort[] = ["curadoria", "preco-asc", "preco-desc", "avaliacao", "desconto"];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("cat") ?? searchParams.get("categoria") ?? undefined;
  const q = searchParams.get("q") ?? undefined;
  const sortParam = searchParams.get("sort");
  const sort = allowedSorts.includes(sortParam as ProductSort)
    ? (sortParam as ProductSort)
    : "curadoria";
  const limitParam = Number(searchParams.get("limit") ?? 0);

  const [products, categories] = await Promise.all([
    getProducts({
      category,
      q,
      sort,
      limit: Number.isFinite(limitParam) && limitParam > 0 ? limitParam : undefined,
    }),
    getCategories(),
  ]);

  return Response.json(
    {
      ok: true,
      total: products.length,
      filters: { category: category ?? null, q: q ?? null, sort },
      products: products.map((product) => ({
        ...product,
        price: product.priceCents / 100,
        originalPrice: product.originalPriceCents / 100,
        categoryName:
          categories.find((item) => item.slug === product.categorySlug)?.name ?? "Curadoria",
        url: `/produto/${product.slug}`,
      })),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
