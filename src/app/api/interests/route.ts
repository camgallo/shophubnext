import { productBySlug } from "@/lib/catalog";
import { getInterestCount, registerInterest } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (!slug) {
    return Response.json({ ok: false, message: "Informe o slug da peça." }, { status: 422 });
  }

  const total = await getInterestCount(slug);
  return Response.json({ ok: true, slug, total });
}

export async function POST(request: Request) {
  let payload: { slug?: unknown };

  try {
    payload = (await request.json()) as { slug?: unknown };
  } catch {
    return Response.json({ ok: false, message: "Requisição inválida." }, { status: 400 });
  }

  if (typeof payload.slug !== "string" || !productBySlug(payload.slug)) {
    return Response.json({ ok: false, message: "Peça não encontrada na coleção." }, { status: 404 });
  }

  const total = await registerInterest(payload.slug);
  return Response.json({ ok: true, slug: payload.slug, total });
}
