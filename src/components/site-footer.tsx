import Link from "next/link";

import { Brand } from "@/components/brand";
import { NewsletterForm } from "@/components/newsletter-form";
import { SparkIcon } from "@/components/icons";
import { SITE } from "@/lib/site";
import type { CatalogCategory } from "@/lib/catalog";

export function SiteFooter({ categories }: { categories: CatalogCategory[] }) {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="container-wide py-14" id="newsletter">
        <div className="grid gap-10 rounded-3xl border border-line bg-white p-7 shadow-[0_1px_2px_rgba(13,21,38,0.04)] md:p-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <SparkIcon className="h-3.5 w-3.5" /> A carta da curadoria
            </p>
            <h2 className="display-title mt-3 text-[1.7rem] text-ink sm:text-[2rem]">
              Os achados chegam antes para quem assina.
            </h2>
            <p className="mt-3 max-w-md text-[0.88rem] leading-relaxed text-muted">
              Toda quinta-feira enviamos de 3 a 5 peças novas, com preço conferido, cupom ativo e o
              motivo real de cada escolha. É uma carta curta — e honesta.
            </p>
          </div>
          <NewsletterForm source="rodape" />
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-[0.82rem] leading-relaxed text-muted">
              Curadoria independente de decoração e casa. Garimpamos a Shopee para você comprar
              melhor, com menos tempo e zero arrependimento.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da ShopHub Curadoria"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-muted transition hover:border-brand-200 hover:text-brand-700"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="3.6" />
                  <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Enviar e-mail para a curadoria"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-muted transition hover:border-brand-200 hover:text-brand-700"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </a>
            </div>
          </div>

          <nav aria-label="Categorias da curadoria">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink">Categorias</h3>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/categoria/${category.slug}`}
                    className="text-[0.82rem] text-muted transition hover:text-brand-700"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Sobre a curadoria">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink">A curadoria</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/colecao" className="text-[0.82rem] text-muted transition hover:text-brand-700">
                  Coleção completa
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-[0.82rem] text-muted transition hover:text-brand-700">
                  Como curamos
                </Link>
              </li>
              <li>
                <Link href="/sobre#criterios" className="text-[0.82rem] text-muted transition hover:text-brand-700">
                  Critérios de seleção
                </Link>
              </li>
              <li>
                <Link href="/favoritos" className="text-[0.82rem] text-muted transition hover:text-brand-700">
                  Minha seleção
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink">Transparência</h3>
            <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
              A ShopHub participa do Programa de Afiliados da Shopee. Podemos receber comissão por
              compras feitas pelos nossos links — sem nenhum custo extra para você. O preço é o
              mesmo e a escolha editorial continua independente.
            </p>
            <Link
              href="/sobre#transparencia"
              className="link-underline mt-3 inline-flex text-[0.78rem] font-semibold text-brand-700"
            >
              Entenda nossa política
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-[0.72rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Curadoria independente de achados da Shopee.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/sobre#criterios" className="transition hover:text-ink">
              Critérios editoriais
            </Link>
            <Link href="/sobre#transparencia" className="transition hover:text-ink">
              Transparência
            </Link>
            <Link href="/colecao" className="transition hover:text-ink">
              Coleção 2026
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Curadoria ativa
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
