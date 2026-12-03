import type { Metadata } from "next";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import "./globals.css";

export const metadata: Metadata = { title: "Carnet de santé des animaux" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="top">
          <Link href="/" className="brand">Carnet de santé</Link>
          <NavLinks />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
