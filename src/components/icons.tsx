import type { CategoryIconKey } from "@/lib/catalog";

type IconProps = { name: CategoryIconKey; className?: string };

export function CategoryIcon({ name, className = "h-5 w-5" }: IconProps) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...common}>
      {name === "lamp" && (
        <>
          <path d="M7 9.5 10.5 4h3L17 9.5H7Z" />
          <path d="M12 9.5V18" />
          <path d="M8.5 20.5h7" />
        </>
      )}
      {name === "vase" && (
        <>
          <path d="M9 3h6v3l-1.4 2.2c1.7 1.6 2.4 3.4 2.4 5.3 0 3.6-1.7 7.5-4 7.5s-4-3.9-4-7.5c0-1.9.7-3.7 2.4-5.3L9 6V3Z" />
          <path d="M9.5 12h5" />
        </>
      )}
      {name === "leaf" && (
        <>
          <path d="M20 4c-7.5.4-13 4-13 10a5 5 0 0 0 5 5c6 0 8-5.5 8-15Z" />
          <path d="M4 21c1-5 4.5-8.5 10-11" />
        </>
      )}
      {name === "sofa" && (
        <>
          <path d="M4 12V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
          <path d="M3 12a2 2 0 0 1 2 2v3h14v-3a2 2 0 0 1 2-2" />
          <path d="M6 17v3M18 17v3" />
          <path d="M8 11h8" />
        </>
      )}
      {name === "shelf" && (
        <>
          <path d="M3 8h18M3 16h18" />
          <path d="M6 8V4M18 8v4M6 16v4" />
          <path d="M10 8v2.5M14 16v-2.5" />
        </>
      )}
      {name === "desk" && (
        <>
          <path d="M3 10h18" />
          <path d="M5 10v10M19 10v10" />
          <path d="M8 6h8l-1 4H9L8 6Z" />
          <path d="M5 14h6" />
        </>
      )}
    </svg>
  );
}

export function StarIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 1.6l2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L1.5 7.8l5.9-.9L10 1.6Z" />
    </svg>
  );
}

export function SparkIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Zm6.5 12l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" />
    </svg>
  );
}
