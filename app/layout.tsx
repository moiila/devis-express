import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevisExpress — Vos devis, simplement.",
  description: "Créez, envoyez et pilotez vos devis freelance en quelques minutes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
