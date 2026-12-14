import { siteUrl } from "./site-info";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "N-Service Bottrop – Entrümpelung, Gartenpflege & Hausmeisterservice";
const description = "N-Service aus Bottrop-Kirchhellen übernimmt Entrümpelung, Gartenpflege, Reinigung, Hausmeisterservice und Transporte. Fragen Sie Viktor Nesterenko direkt an.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  referrer: "no-referrer",
  title: {
    default: title,
    template: "%s | N-Service Bottrop",
  },
  description,
  authors: [{ name: "N-Service, Viktor Nesterenko" }],
  creator: "N-Service",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon-32.png",
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    siteName: "N-Service Bottrop",
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "N-Service – Alles rund ums Haus in Bottrop-Kirchhellen" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#171b1d",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
