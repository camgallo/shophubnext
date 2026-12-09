import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCategories, getProducts } from "@/lib/data";
import { SITE, SITE_URL, organizationJsonLd, websiteJsonLd } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.title,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: SITE.keywords,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "shopping",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE_URL,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: "https://images.pexels.com/photos/36777853/pexels-photo-36777853.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=630",
        width: 1200,
        height: 630,
        alt: "Sala de estar clara com decoração curada pela ShopHub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [
      "https://images.pexels.com/photos/36777853/pexels-photo-36777853.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=630",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#1d4ed8",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  const navCategories = categories.map((category) => ({
    slug: category.slug,
    name: category.name,
    tagline: category.tagline,
    icon: category.icon,
    count: products.filter((product) => product.categorySlug === category.slug).length,
  }));

  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Inter:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-white text-ink antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <div className="border-b border-brand-800/40 bg-ink text-white">
          <div className="container-wide flex h-9 items-center justify-center gap-2 sm:justify-between">
            <p className="flex items-center gap-1.5 text-[0.68rem] font-medium tracking-wide text-white/85">
              <span className="text-brand-300">✦</span>
              Curadoria premium · 12 peças aprovadas uma a uma
            </p>
            <p className="hidden items-center gap-4 text-[0.66rem] text-white/60 sm:flex">
              <span>Frete e cupons verificados</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Links seguros da Shopee</span>
            </p>
          </div>
        </div>
        <SiteHeader categories={navCategories} />
        <main id="conteudo">{children}</main>
        <SiteFooter categories={categories} />
        <JsonLd id="ld-website" data={websiteJsonLd()} />
        <JsonLd id="ld-organization" data={organizationJsonLd()} />
      </body>
    </html>
  );
}
