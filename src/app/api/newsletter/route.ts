import { subscribeToNewsletter } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: { email?: unknown; source?: unknown };

  try {
    payload = (await request.json()) as { email?: unknown; source?: unknown };
  } catch {
    return Response.json({ ok: false, message: "Requisição inválida." }, { status: 400 });
  }

  if (typeof payload.email !== "string" || !payload.email.trim()) {
    return Response.json(
      { ok: false, message: "Informe um e-mail válido para receber a curadoria." },
      { status: 422 },
    );
  }

  const source = typeof payload.source === "string" ? payload.source.slice(0, 60) : "site";
  const result = await subscribeToNewsletter(payload.email, source);

  return Response.json(result, { status: result.ok ? 200 : 422 });
}
