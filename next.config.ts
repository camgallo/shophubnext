import type { NextConfig } from "next";

/**
 * Origens extras liberadas para os recursos de desenvolvimento (HMR, /_next/*).
 *
 * Por padrão o `next dev` só aceita requisições de `localhost`. Se você abrir o site
 * pelo endereço de rede da máquina (ex.: 192.168.x.x ou um IP link-local 169.254.x.x),
 * o Next bloqueia os assets e a página aparece sem estilo.
 *
 * Ajuste via `.env`: ALLOWED_DEV_ORIGINS="192.168.0.10,meu-pc.local"
 * (aceita lista separada por vírgula e padrões como "*.minha-rede.local").
 */
const allowedDevOrigins = (process.env.ALLOWED_DEV_ORIGINS ?? "169.254.83.107")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  allowedDevOrigins,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;
