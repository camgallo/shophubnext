"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductGallery({
  images,
  name,
  badges,
  discount,
}: {
  images: string[];
  name: string;
  badges: string[];
  discount: number;
}) {
  const gallery = images.length ? images : [""];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border border-line bg-sand">
        <div className="relative aspect-square">
          <Image
            src={gallery[active]}
            alt={`${name} — imagem ${active + 1} da curadoria ShopHub`}
            fill
            priority
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
        <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-1.5">
          {badges.map((badge) => (
            <span key={badge} className="badge">
              {badge}
            </span>
          ))}
        </div>
        {discount > 0 && (
          <span className="absolute bottom-4 left-4 rounded-full bg-brand-600 px-3 py-1.5 text-[0.72rem] font-semibold text-white shadow-sm">
            −{discount}% hoje
          </span>
        )}
        <span className="absolute bottom-4 right-4 rounded-full border border-white/60 bg-white/95 px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur">
          Testado pela curadoria
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {gallery.slice(0, 3).map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Ver imagem ${index + 1} de ${name}`}
            aria-pressed={active === index}
            className={`relative aspect-[4/3] overflow-hidden rounded-xl border bg-sand transition ${
              active === index
                ? "border-brand-500 ring-2 ring-brand-100"
                : "border-line hover:border-brand-200"
            }`}
          >
            <Image src={image} alt="" fill sizes="160px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
