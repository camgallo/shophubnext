import { getCategories, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return Response.json(
    {
      ok: true,
      total: categories.length,
      categories: categories.map((category) => ({
        slug: category.slug,
        name: category.name,
        tagline: category.tagline,
        description: category.description,
        imageUrl: category.imageUrl,
        icon: category.icon,
        count: products.filter((product) => product.categorySlug === category.slug).length,
        url: `/categoria/${category.slug}`,
      })),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
