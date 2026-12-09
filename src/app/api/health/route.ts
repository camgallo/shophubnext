import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!process.env.DATABASE_URL?.trim()) {
    return Response.json({
      ok: true,
      mode: "catalogo-estatico",
      database: "nao configurado (DATABASE_URL ausente)",
    });
  }

  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, mode: "postgres", database: "conectado" });
  } catch {
    return Response.json(
      { ok: false, mode: "postgres", database: "indisponivel" },
      { status: 500 },
    );
  }
}
