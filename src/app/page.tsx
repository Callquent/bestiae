import Link from "next/link";
import { prisma } from "@/lib/db";
import { toggleCare } from "@/lib/actions/animals";
import { CareIcon, SpeciesIcon } from "@/components/ui/Icons";
import { age, fmt, img, isLate, typeClass } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function Home() {
  const animals = await prisma.animal.findMany({
    orderBy: { name: "asc" },
    include: { weights: { orderBy: { date: "desc" }, take: 1 } },
  });
  const cares = await prisma.care.findMany({
    where: { done: false },
    orderBy: { date: "asc" },
    take: 8,
    include: { animal: true },
  });

  return (
    <>
      <div className="pagehead">
        <h1>Mes animaux</h1>
        <Link href="/animaux/nouveau" className="btn">Ajouter un animal</Link>
      </div>
      {animals.length === 0 && (
        <p className="empty">Aucun animal pour l’instant. <Link href="/animaux/nouveau">Créez la première fiche.</Link></p>
      )}
      <div className="cards">
        {animals.map((a) => (
          <Link key={a.id} href={`/animaux/${a.id}`} className="animal">
            {a.photo ? <img src={img(a.photo)} alt={a.name} /> : <div className="ph"><SpeciesIcon name={a.species} size={36} /></div>}
            <div>
              <strong>{a.name}</strong>
              <span>{[a.species, a.breed, age(a.birthDate)].filter(Boolean).join(", ")}</span>
              {a.weights[0] && <span>{a.weights[0].kg} kg</span>}
            </div>
          </Link>
        ))}
      </div>

      <h2>Soins à venir</h2>
      {cares.length === 0 && <p className="empty">Aucun soin planifié.</p>}
      <ul className="list">
        {cares.map((c) => (
          <li key={c.id} className={typeClass(c.type)}>
            <div className="item">
              <span className="ico"><CareIcon name={c.type} /></span>
              <div>
                <strong>{c.title}</strong> — <Link href={`/animaux/${c.animalId}`}>{c.animal.name}</Link>
                <span className={isLate(c.date) ? "late" : "muted"}>{isLate(c.date) ? "En retard : " : ""}{fmt(c.date)} · {c.type}</span>
              </div>
            </div>
            <form action={toggleCare.bind(null, c.id)}><button className="btn small">Fait</button></form>
          </li>
        ))}
      </ul>
    </>
  );
}
