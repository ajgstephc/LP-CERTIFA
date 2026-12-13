import type { Metadata, Viewport } from "next";
// Polices auto-hébergées (mêmes familles que certifa.art).
import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://web.certifa.art"),
  title: "Certifa — Certificats d'authenticité pour vos œuvres",
  description:
    "Certificats d'authenticité numériques pour les œuvres d'art, vérifiables par QR code. Identité de l'artiste vérifiée, vérification à vie en un scan.",
  openGraph: {
    title: "Certifa — Certificats d'authenticité pour vos œuvres",
    description:
      "Un certificat numérique vérifiable par QR code pour chaque œuvre. Identité de l'artiste vérifiée, vérification à vie en un scan.",
    url: "https://web.certifa.art",
    siteName: "Certifa",
    images: ["/images/certificat-exemple.jpg"],
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
