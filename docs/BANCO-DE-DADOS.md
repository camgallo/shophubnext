# Banco de dados online (free) — panorama e como plugar neste projeto

> Verificado em janeiro/2026 na documentação oficial dos provedores. Limites de free tier mudam com
> frequência: confirme na página de pricing antes de decidir.

## 1. O que este projeto realmente precisa

Hoje o catálogo (12 peças / 6 categorias) vive em `src/lib/catalog.ts`. O banco só é necessário para:

| Tabela | Dado | Volume esperado |
| --- | --- | --- |
| `newsletter_subscribers` | e-mails | dezenas a milhares |
| `product_interests` | cliques em "Comprar na Shopee" | cresce rápido, mas é só log |
| `categories` / `products` | espelho do catálogo | 18 linhas |

Conclusão: qualquer free tier resolve. O critério de escolha não é tamanho, e sim
**compatibilidade com o runtime do deploy** (Workers não suporta conexão TCP pura para Postgres
sem Hyperdrive/driver HTTP).

## 2. Postgres gerenciado (recomendado se quiser SQL relacional)

| Provedor | Free tier | Pausa por inatividade | Observações |
| --- | --- | --- | --- |
| **Neon** | 100 projetos, 1 GB/projeto (20 GB na conta), 100 CU-horas/projeto/mês, 10 branches, restore de 6 h | Não pausa o projeto; só a computação dorme após 5 min e acorda em ~centenas de ms | **Melhor encaixe com Workers** (driver HTTP). Ao estourar cota, só bloqueia escrita — não apaga dados |
| **Supabase** | 2 projetos ativos, 500 MB de banco, CPU compartilhada/500 MB RAM, 1 GB de arquivos, 50k MAU de Auth | **Pausa após 1 semana sem uso** (precisa retomar no painel) | Traz Auth/Storage/Realtime. Em Workers, conectar pelo pooler (porta 6543) com `prepare: false` |
| **Cloudflare Hyperdrive** | 100.000 queries/dia | — | Não é banco: é pooler/cache na frente de um Postgres externo (Neon, RDS, PlanetScale…) |
| **Render / Railway / Aiven** | planos gratuitos existem, mas mudam/expiram com frequência | varia | Só use se já tiver conta; costuma exigir cartão |

## 3. SQLite gerenciado

| Provedor | Free tier | Observação |
| --- | --- | --- |
| **Cloudflare D1** | 5 GB, 5 mi linhas lidas/dia, 100 mil escritas/dia, 10 bancos | Nativo da Cloudflare, sem latência de rede. **Não é Postgres** — exige reescrever o schema para SQLite |
| **Turso** | plano gratuito com bancos por projeto | LibSQL/SQLite; funciona bem em edge. Confirme limites atuais no site |

## 4. Como plugar cada um neste projeto

O único arquivo que muda é `src/db/index.ts` (e, no caso do D1, também `src/db/schema.ts`).

### 4.1 Neon (Workers-friendly)

```bash
npm i @neondatabase/serverless
```

```ts
// src/db/index.ts
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql);
```

O restante do código (`src/lib/data.ts`) não muda: mesmas queries Drizzle.

### 4.2 Postgres externo via Hyperdrive (Cloudflare)

```bash
npm i postgres
```

```ts
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const { env } = await getCloudflareContext({ async: true });
const client = postgres(env.HYPERDRIVE.connectionString, { max: 5 });
export const db = drizzle(client);
```

### 4.3 Supabase (pooler)

```ts
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const client = postgres(process.env.DATABASE_URL!, { prepare: false });
export const db = drizzle(client);
```

`DATABASE_URL` = string do pooler (porta 6543), não a conexão direta.

### 4.4 Cloudflare D1

1. Trocar `src/db/schema.ts` de `pg-core` para `sqlite-core` (`integer` PK, `text`, `real`).
2. `src/db/index.ts`: `import { drizzle } from "drizzle-orm/d1"; export const db = drizzle(env.DB);`
3. `wrangler.jsonc`: binding `d1_databases` com o `database_id`.
4. Migrações: `drizzle-kit generate` + `wrangler d1 migrations apply`, em vez de `drizzle-kit push`.

Importante: os tipos `jsonb` atuais (galeria, badges, specs) viram `text` com `JSON.stringify`, ou
`text({ mode: "json" })` no SQLite.

## 5. Cuidados ao trocar o driver

- `src/db/index.ts` atual **lança erro** se `DATABASE_URL` não existir no import. Em Workers, a
  variável chega por `vars`/`secret` — configure antes do primeiro request.
- `images.unoptimized: true` já está ativo (necessário no Workers).
- `try/catch` com fallback em `src/lib/data.ts` já protege o catálogo: banco fora do ar não derruba
  home, categorias e produtos.
- Seed automático roda na primeira leitura: em produção, prefira rodar `drizzle-kit push` no deploy
  e deixar o seed como rede de segurança.
- Log de cliques cresce sem limite: agende uma limpeza (`DELETE FROM product_interests WHERE
  created_at < now() - interval '180 days'`) ou agregue em contadores.

## 6. Recomendação prática

1. **Publicar agora, sem banco:** export estático no Cloudflare Pages; newsletter via serviço
   externo (Buttondown/Formspree) ou D1.
2. **Newsletter + métricas próprias:** Neon free + Workers via OpenNext — 1 GB e 100 CU-horas
   sobram para esse volume, e a computação dormindo não derruba o site (as páginas são estáticas).
3. **Quando o volume crescer:** só então avaliar plano pago (Neon Launch é pay-as-you-go sem
   mensalidade mínima).
