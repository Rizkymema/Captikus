import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  keywords: [
    "Cap Tikus",
    "Minahasa Spirit",
    "Aren Palm Distillation",
    "Saguer",
    "North Sulawesi Alcohol",
    "Indonesian Palm Spirit",
    "Craft Distillation",
  ],
  authors: [{ name: "Cap Tikus Brand Team" }],
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "id_ID",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-ink text-mist antialiased selection:bg-amber selection:text-ink">
        {children}
      </body>
    </html>
  );
}
