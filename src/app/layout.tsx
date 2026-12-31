import type { Metadata } from "next";
import Link from "next/link";
import NavLinks from "@/components/layout/Nav";
import "@/styles/globals.css";

export const metadata: Metadata = { title: "Carnet de santé des animaux" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="top">
          <Link href="/" className="brand"><img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logo.svg`} alt="" width={30} height={30} style={{ verticalAlign: "middle", marginRight: 10 }} />Carnet de santé</Link>
          <NavLinks />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
