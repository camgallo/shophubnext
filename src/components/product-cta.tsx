"use client";

import { useState } from "react";

import { FavoriteButton } from "@/components/favorite-button";

export function ProductCta({
  slug,
  shopeeUrl,
  coupon,
  initialClicks,
}: {
  slug: string;
  shopeeUrl: string;
  coupon: string | null;
  initialClicks: number;
}) {
  const [clicks, setClicks] = useState(initialClicks);
  const [copied, setCopied] = useState(false);

  async function trackClick() {
    setClicks((current) => current + 1);
    try {
      await fetch("/api/interests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
        keepalive: true,
      });
    } catch {
      /* rastreamento best-effort */
    }
  }

  async function copyCoupon() {
    if (!coupon) return;
    try {
      await navigator.clipboard.writeText(coupon);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-6">
      {coupon && (
        <button
          type="button"
          onClick={copyCoupon}
          className="mb-3 flex w-full items-center justify-between gap-3 rounded-xl border border-dashed border-brand-300 bg-brand-50/70 px-4 py-3 text-left transition hover:bg-brand-50"
        >
          <span>
            <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
              Cupom verificado
            </span>
            <span className="mt-0.5 block font-mono text-[0.92rem] font-semibold tracking-wide text-ink">
              {coupon}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.72rem] font-semibold text-brand-700 shadow-sm">
            {copied ? (
              <>
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 8 3.5 3.5L13 5" />
                </svg>
                Copiado
              </>
            ) : (
              <>
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <rect x="5" y="5" width="8" height="8" rx="1.5" />
                  <path d="M11 5V4a1.5 1.5 0 0 0-1.5-1.5h-5A1.5 1.5 0 0 0 3 4v5A1.5 1.5 0 0 0 4.5 10H5" />
                </svg>
                Copiar cupom
              </>
            )}
          </span>
        </button>
      )}

      <a
        href={shopeeUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={trackClick}
        className="btn btn-primary w-full !py-4 text-[0.92rem]"
      >
        Comprar na Shopee
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h7v7M13 3 5 11" />
        </svg>
      </a>
      <div className="mt-2.5">
        <FavoriteButton slug={slug} name="esta peça" variant="wide" />
      </div>

      <p className="mt-3 text-center text-[0.7rem] leading-relaxed text-muted">
        Link de afiliado: você paga o mesmo preço e a curadoria continua independente.{" "}
        <span className="font-medium text-ink">{clicks.toLocaleString("pt-BR")}</span> pessoas já
        abriram este achado.
      </p>
    </div>
  );
}
