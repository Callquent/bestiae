import Link from "next/link";
import { prisma } from "@/lib/db";
import { CareIcon } from "@/components/ui/Icons";
import { typeClass } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function Calendrier({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const { m: month } = await searchParams;
  const now = new Date();
  const [y, m] = (month ?? `${now.getFullYear()}-${now.getMonth() + 1}`).split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1));
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7;
  const cares = await prisma.care.findMany({
    where: { date: { gte: first, lt: new Date(Date.UTC(y, m, 1)) } },
    include: { animal: true },
    orderBy: { date: "asc" },
  });
  const prev = new Date(Date.UTC(y, m - 2, 1));
  const next = new Date(Date.UTC(y, m, 1));
  const key = (d: Date) => `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}`;
  const title = first.toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <div className="month">
        <Link className="btn small" href={`/calendrier?m=${key(prev)}`}>Précédent</Link>
        <h1>{title}</h1>
        <Link className="btn small" href={`/calendrier?m=${key(next)}`}>Suivant</Link>
      </div>
      <div className="cal">
        {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((d) => <div key={d} className="dow">{d}</div>)}
        {Array.from({ length: offset }).map((_, i) => <div key={"e" + i} />)}
        {Array.from({ length: days }).map((_, i) => {
          const day = i + 1;
          const list = cares.filter((c) => c.date.getUTCDate() === day);
          return (
            <div key={day} className="day">
              <b>{day}</b>
              {list.map((c) => (
                <Link key={c.id} href={`/animaux/${c.animalId}`} className={`chip ${typeClass(c.type)} ${c.done ? "done" : ""}`}>
                  <CareIcon name={c.type} size={11} />
                  <span>{c.animal.name} : {c.title}</span>
                </Link>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
