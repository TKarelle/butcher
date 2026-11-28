import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  style: ["normal"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mills & Sons · Family Butchers in Southwold, Suffolk",
    template: "%s · Mills & Sons Butchers Southwold",
  },
  description:
    "Family butchers on Market Place, Southwold since 1684. Locally reared Suffolk beef, pork, lamb and venison, deli and cheese. Christmas orders open. Mon–Sat 8am–5pm.",
  keywords: [
    "butcher Southwold",
    "Southwold butchers",
    "Suffolk butcher",
    "local meat Southwold",
    "Christmas turkey Southwold",
    "Mills and Sons",
    "Mills & Sons & Daughters",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Mills & Sons",
    title: "Mills & Sons · Butchers on Market Place, Southwold since 1684",
    description: "Locally reared Suffolk meat, cut by the Mills family at 23 Market Place, Southwold.",
    images: [{ url: "/images/shopfront.jpg", width: 1024, height: 693, alt: "Mills & Sons shopfront, Southwold" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${anton.variable} ${archivo.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
