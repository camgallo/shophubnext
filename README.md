# ShopHub Curadoria

Curadoria premium de decoração e casa: 12 peças selecionadas da Shopee, divididas em 6 categorias
(Iluminação, Vasos & Objetos, Plantas & Flores, Móveis & Casa, Parede & Prateleiras, Escritório).

- **Stack:** Next.js 16 (App Router, React 19) + TypeScript + Tailwind CSS 4 + PostgreSQL via Drizzle ORM
- **SEO:** metadata por página, canonical, Open Graph/Twitter, `sitemap.xml`, `robots.txt` e JSON-LD
  (WebSite, Organization, ItemList, CollectionPage, Product/Offer/AggregateRating, BreadcrumbList,
  HowTo, FAQPage)
- **Páginas:** `/`, `/colecao`, `/categoria/[slug]` (6), `/produto/[slug]` (12), `/favoritos`, `/sobre`
- **APIs:** `/api/products`, `/api/categories`, `/api/newsletter`, `/api/interests`, `/api/health`

## 0. Como visualizar localmente

### Requisito único

- **Node.js 20 ou superior** (`node -v` para conferir). Nada mais é obrigatório: **sem banco de
  dados o site abre normalmente** (catálogo estático).

### Modo mais rápido (sem banco)

```bash
npm install
npm run dev
```

Abra **http://localhost:3000**.

Nesse modo: home, `/colecao` (com todos os filtros), as 6 categorias, as 12 páginas de produto,
`/favoritos` e `/sobre` funcionam por completo. Ficam inertes apenas o formulário de newsletter
(mostra mensagem de indisponibilidade) e o contador de cliques — porque ambos gravam no banco.

### Produção local (para ver exatamente como o site vai ao ar)

```bash
npm run build
npm start
```

### Modo completo (com PostgreSQL)

```bash
# 1) tenha um Postgres rodando e crie o arquivo de ambiente
cp .env.example .env
#    edite .env: DATABASE_URL=postgresql://usuario:senha@127.0.0.1:5432/seu_banco

# 2) crie as tabelas
npx drizzle-kit push

# 3) rode
npm run dev
```

Com o banco conectado, além de tudo acima funcionam a newsletter, o contador de cliques e o
`/api/health` (retorna `{"ok":true,"mode":"postgres"}`). As 12 peças são inseridas automaticamente
na primeira leitura.

Se não tiver Postgres instalado, use Docker:

```bash
docker run --name curadoria -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=app_db -p 5432:5432 -d postgres:16
# DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
```

Ou use um Postgres gerenciado free (Neon) — ver [`docs/BANCO-DE-DADOS.md`](./docs/BANCO-DE-DADOS.md).

### Problemas comuns

| Sintoma | Causa / solução |
| --- | --- |
| `next: command not found` | rode `npm install` na raiz do projeto |
| Porta 3000 ocupada | `npm run dev -- -p 3001` |
| `DATABASE_URL não configurada` aparece no console | comportamento esperado no modo estático; o site continua funcionando |
| `ECONNREFUSED 127.0.0.1:5432` | `.env` aponta para um Postgres que não está rodando; corrija a URL, suba o banco ou remova a linha para usar o modo estático |
| Newsletter não envia | modo estático ou tabela ausente; rode `npx drizzle-kit push` |
| Aviso `Blocked cross-origin request ... from "169.254.x.x"` e página sem estilo | você abriu o site pelo endereço de rede. Use `http://localhost:3000` (recomendado). Para permitir outra origem, defina `ALLOWED_DEV_ORIGINS` no `.env` ou já use o IP liberado em `next.config.ts` |
| `[curadoria] catálogo em modo estático` no console | esperado sem banco: o site funciona por completo com o catálogo estático |
| `[DEP0205] module.register() is deprecated` | aviso interno de dependência (drizzle), não é erro do projeto |

### Dicas de `next dev`

- A linha `Network:` no terminal mostra o IP da máquina na rede local (às vezes um IP
  link-local `169.254.x.x` de um adaptador virtual). Ela **não** é um endereço público — para ver o
  site, use `http://localhost:3000`.
- Para o servidor escutar apenas na sua máquina: `npm run dev -- -H 127.0.0.1`.
- Para desativar a telemetria do Next: `npx next telemetry disable`.

## 1. Onde fica o conteúdo

O conteúdo editorial é **estático e versionado** em [`src/lib/catalog.ts`](./src/lib/catalog.ts):
categorias, 12 produtos, textos, preços, especificações, cupons e links de afiliado.

## 2. PostgreSQL + Drizzle ORM

São duas coisas diferentes:

- **PostgreSQL** é o servidor de banco de dados (um processo separado, com host/porta/usuário/senha).
  Neste ambiente ele roda em `127.0.0.1:5432`. **Ele não vai dentro do projeto Next** — nunca vai
  junto no ZIP, nem no `git push`. Em produção é um serviço à parte (Neon, Supabase, RDS, Hyperdrive…).
- **Drizzle ORM** é só a camada TypeScript que fala com esse banco. A "definição do banco" (tabelas)
  é código versionado em [`src/db/schema.ts`](./src/db/schema.ts); o Drizzle gera o SQL a partir dele.

O que o repositório contém: código do schema, seed automático e queries. O que ele **não** contém:
dados nem o servidor do banco.

| Tabela | Uso | Essencial? |
| --- | --- | --- |
| `categories` | espelho das categorias | não (fallback estático) |
| `products` | espelho das 12 peças | não (fallback estático) |
| `newsletter_subscribers` | e-mails da newsletter | sim, se quiser newsletter própria |
| `product_interests` | cliques em "Comprar na Shopee" | sim, se quiser métrica própria |

Todas as leituras em `src/lib/data.ts` têm `try/catch` com fallback para o catálogo estático.
**Sem banco, todas as páginas do catálogo continuam funcionando**; apenas newsletter e contador de
cliques ficam inertes.

## 3. Rodando localmente

```bash
npm install
npx drizzle-kit push        # cria as tabelas no Postgres
npm run dev                 # http://localhost:3000
```

Scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

### Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `DATABASE_URL` | para usar banco | string de conexão PostgreSQL |
| `NEXT_PUBLIC_SITE_URL` | recomendada | URL pública usada em canonical, OG, sitemap e JSON-LD |

## 4. Deploy no Cloudflare — fatos verificados (jan/2026)

### 4.1 Existe upload de ZIP? Sim, mas com uma pegadinha

- **Pages → Direct Upload (dashboard):** aceita **arquivo ZIP ou pasta** em
  *Workers & Pages → Create application → Drag and drop your files*. Limites: **1.000 arquivos**,
  **25 MiB por arquivo**. Não faz build e **não compila `functions/`** (só `_worker.js`).
- **Cloudflare Drop** (`cloudflare.com/drop`, jul/2026): ZIP de site estático com preview de 1 hora
  e depois claim na conta.
- **O que isso significa:** esse ZIP precisa ser o **resultado já construído** (`out/`), não o projeto
  Next com `package.json`, `src/` e `app/`. Cloudflare não roda `npm install` nem `next build` nesse
  fluxo. Um ZIP do código-fonte não gera site.
- Para build a partir do código, o caminho é **Git + Workers Builds** (ou Wrangler no CI).

### 4.2 Caminhos oficiais para Next.js (situação atual)

| Caminho | Como funciona | Observações |
| --- | --- | --- |
| **vinext** (recomendado pela Cloudflare) | Vite plugin que reimplementa a API do Next; `vinext init` num projeto existente | Beta, mas é o default indicado pela Cloudflare para novos deploys |
| **OpenNext adapter** | `@opennextjs/cloudflare` transforma o build do Next em Worker | Suporta Next 16; **não suporta Turbopack** → usar `next build --webpack` |
| **Static export no Pages** | `output: "export"` → `out/` → ZIP/Wrangler | Só assets estáticos; sem APIs, sem SSR |

Detalhes que importam no plano **Workers Free**:
- Worker limitado a **3 MiB comprimidos** (10 MiB no plano pago de US$ 5).
- `nodejs_compat` + `compatibility_date` ≥ `2024-09-23` são obrigatórios no OpenNext.
- `next/image` precisa de Cloudflare Images ou `unoptimized: true` (já está ativo aqui).
- Sem banco nativo: Workers não acessam `127.0.0.1`.

### 4.3 Bancos no plano free da Cloudflare

| Opção | Free tier | É PostgreSQL? |
| --- | --- | --- |
| **D1** | 5 GB, 5M linhas lidas/dia, 100k escritas/dia, 10 bancos | Não — SQLite |
| **Hyperdrive** | 100.000 queries/dia (incluído no free) | Sim — na frente de um Postgres externo |
| **Neon / Supabase** | free tier próprio, fora da Cloudflare | Sim |
| **KV / R2** | KV 100k leituras/dia; R2 10 GB | Não |

Ou seja: **Cloudflare não hospeda PostgreSQL próprio**. Para manter Postgres, você aponta para Neon
(driver HTTP `@neondatabase/serverless` + `drizzle-orm/neon-http`) ou usa Hyperdrive na frente de um
Postgres externo (driver `postgres.js`). Para D1, o driver é `drizzle-orm/d1`, dialect SQLite.

### 4.4 Passo a passo recomendado (Opção A — Workers + Neon)

1. `npm i @opennextjs/cloudflare` e `npm i -D wrangler`.
2. Criar `wrangler.jsonc`: `main: ".open-next/worker.js"`, `compatibility_date` recente,
   `compatibility_flags: ["nodejs_compat"]`, `assets.directory: ".open-next/assets"`.
3. Criar `open-next.config.ts` com `defineCloudflareConfig()`.
4. Criar `open-next.config.ts`/scripts: `deploy`, `preview`, `upload`, `cf-typegen`.
5. Trocar `src/db/index.ts` do driver `pg` para o driver Neon HTTP.
6. `npx drizzle-kit push` apontando para o banco Neon.
7. `npm run deploy` (ou conectar o repo no Workers Builds).
8. `wrangler secret put DATABASE_URL` e configurar `NEXT_PUBLIC_SITE_URL` **em build time**.

### 4.5 Passo a passo recomendado (Opção B — 100% estático, mais simples)

Como o catálogo é estático, esta é a rota de menor custo/manutenção:

1. `next.config.ts`: `output: "export"` (e remover o bloco `headers()`).
2. `/colecao`: os filtros já rodam no client; mover a leitura de `searchParams` para
   `useSearchParams` dentro de `<Suspense>`.
3. Newsletter: Cloudflare Function + D1, ou serviço externo (Buttondown, Formspree, Resend).
4. `npx next build` → pasta `out/`.
5. Fazer ZIP **do conteúdo de `out/`** e usar *Drag and drop*, ou `npx wrangler pages deploy out`.
6. Domínio em *Custom domains* e apontar `NEXT_PUBLIC_SITE_URL` para ele.

## 5. Bancos free (online) e troca de driver

Panorama completo de provedores gratuitos (Neon, Supabase, Cloudflare D1, Hyperdrive, Turso), com
limites verificados e o código exato de troca de driver: [`docs/BANCO-DE-DADOS.md`](./docs/BANCO-DE-DADOS.md).

Resumo: **Neon** é o melhor encaixe com Workers (driver HTTP, não pausa o projeto por inatividade);
**Supabase** pausa após 1 semana sem uso; **D1** é SQLite nativo (exige reescrever o schema). O único
arquivo que muda é `src/db/index.ts` (e `schema.ts` no caso do D1).

## 6. Recomendação para este projeto

12 produtos fixos não justificam banco. Para publicar rápido e de graça: **Opção B** (estático no
Cloudflare Pages) com newsletter em D1/serviço externo. Se a newsletter e a métrica de cliques forem
importantes desde o dia 1, **Opção A + Neon** mantém o código atual quase intacto (troca de driver).

Se o objetivo principal é um site de conteúdo em Astro + Pages, o catálogo e todo o SEO já estão
prontos para reuso; o que precisaria ser reescrito são as ilhas interativas (filtros, menu lateral,
galeria, favoritos, formulário).

## 6. Checklist para o GitHub

1. `git init && git add . && git commit -m "ShopHub Curadoria"`.
2. Confirme que `.env` **não** está versionado (já está no `.gitignore`).
3. Configure `DATABASE_URL`/`NEXT_PUBLIC_SITE_URL` nos secrets do provedor.
4. Rode `npx drizzle-kit push` contra o banco de produção (ou deixe o seed automático criar as
   linhas na primeira requisição).
5. Atualize `NEXT_PUBLIC_SITE_URL` para o domínio final antes de gerar o build.

## Aviso editorial

Curadoria independente com links de afiliado da Shopee (`rel="sponsored"`). Preços e cupons devem
ser reconferidos periodicamente; os dados atuais são ilustrativos do catálogo editorial.
