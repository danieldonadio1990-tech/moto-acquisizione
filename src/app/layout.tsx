import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { BRAND, siteUrl } from "@/config/business";
import { OrganizationJsonLd } from "@/components/OrganizationJsonLd";
import { indexingEnabled } from "@/config/seo";
import "./globals.css";

// Geist (testo) e Archivo (titoli): SIL Open Font License, self-hosted, nessuna richiesta a server esterni
// (licenze in src/fonts/OFL-geist.txt e OFL-archivo.txt)
const body = localFont({
  src: "../fonts/geist-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  style: "normal",
  display: "swap",
});
const display = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  variable: "--font-display-face",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: `${BRAND.tagline} | ${BRAND.name}`, template: `%s | ${BRAND.name}` },
  description: BRAND.description,
  applicationName: BRAND.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: BRAND.name,
    title: `${BRAND.tagline} | ${BRAND.name}`,
    description: BRAND.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: `${BRAND.tagline} | ${BRAND.name}`, description: BRAND.description },
  robots: indexingEnabled() ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
  // verifica di proprietà su Google Search Console (valore pubblico, non è un segreto)
  verification: { google: "vqw8gNc8u-f7EZsVte5k5sQV8rOdsebpI-mq2Kbkb5c" },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  width: "device-width",
  viewportFit: "cover",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${body.variable} ${display.variable} antialiased`}>
      <body className="min-h-dvh">
        <OrganizationJsonLd />
        {children}
      </body>
    </html>
  );
}
