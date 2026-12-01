import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { company, photos } from "@/lib/data";

// Polices auto-hébergées et préchargées : Archivo (largeur variable, titres étirés façon signalétique) et JetBrains Mono (données, prix).
const archivo = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});
const mono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono-jb",
  weight: "100 800",
  display: "swap",
  preload: false,
});

const title = `${company.fullName} — Plombier chauffagiste à Toulon, urgence 7j/7 (site de démonstration)`;
const description =
  "Dépannage de fuite, débouchage, chauffe-eau, chaudière et pompe à chaleur. Prix annoncé avant intervention, devis en ligne. Démo de site pour un artisan fictif, réalisée par Théo, développeur web freelance.";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title,
  description,
  applicationName: company.fullName,
  authors: [{ name: "Théo" }],
  creator: "Théo",
  keywords: ["plombier Toulon", "chauffagiste", "dépannage fuite", "chauffe-eau", "entretien chaudière", "pompe à chaleur", "site vitrine", "démo", "développeur freelance"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: `${company.fullName} (démo)`,
    title,
    description,
    images: [{ url: `${photos.hero.src}?w=1200&h=630&fit=crop&q=70&auto=format`, width: 1200, height: 630, alt: photos.hero.alt }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ffd000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${archivo.variable} ${mono.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
