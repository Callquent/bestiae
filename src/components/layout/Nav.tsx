"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarIcon, SpeciesIcon } from "@/components/ui/Icons";

// Menu : Tableau de bord, puis la section Animaux.
export default function NavLinks() {
  const p = usePathname() ?? "/";
  const dash = p.startsWith("/calendrier");
  const cur = (on: boolean) => (on ? ("page" as const) : undefined);

  return (
    <nav className="mainnav" aria-label="Navigation principale">
      <Link href="/calendrier" className={`dash ${dash ? "on" : ""}`} aria-current={cur(dash)}>
        <CalendarIcon size={16} />Tableau de bord
      </Link>
      <span className="sep" aria-hidden="true" />
      <div className="steps">
        <Link href="/" className={`step ${dash ? "" : "on"}`} aria-current={cur(!dash)}>
          <SpeciesIcon name="Autre" size={16} />Animaux
        </Link>
      </div>
    </nav>
  );
}
