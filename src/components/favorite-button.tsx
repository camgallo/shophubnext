"use client";

import { useCallback, useEffect, useState } from "react";

import { FAVORITES_EVENT, readFavorites, toggleFavorite } from "@/lib/favorites";

export function FavoriteButton({
  slug,
  name,
  variant = "icon",
}: {
  slug: string;
  name: string;
  variant?: "icon" | "wide";
}) {
  const [saved, setSaved] = useState(false);

  const sync = useCallback(() => setSaved(readFavorites().includes(slug)), [slug]);

  useEffect(() => {
    sync();
    window.addEventListener(FAVORITES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [sync]);

  const onClick = () => {
    toggleFavorite(slug);
    setSaved(readFavorites().includes(slug));
  };

  if (variant === "wide") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={saved}
        className={`btn w-full border ${
          saved
            ? "border-brand-200 bg-brand-50 text-brand-700"
            : "border-line bg-white text-ink hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill={saved ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20s-7-4.5-7-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 3.1C19 15.5 12 20 12 20Z" />
        </svg>
        {saved ? "Salvo na minha seleção" : "Salvar na minha seleção"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={saved ? `Remover ${name} da minha seleção` : `Salvar ${name} na minha seleção`}
      title={saved ? "Remover da minha seleção" : "Salvar na minha seleção"}
      className={`grid h-8 w-8 place-items-center rounded-full border backdrop-blur transition ${
        saved
          ? "border-brand-200 bg-white text-brand-600"
          : "border-white/70 bg-white/90 text-muted hover:text-brand-600"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20s-7-4.5-7-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 3.1C19 15.5 12 20 12 20Z" />
      </svg>
    </button>
  );
}
