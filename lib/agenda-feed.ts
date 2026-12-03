// Flux de dates pour l'application « agenda » (contrat : GET /api/agenda?from=YYYY-MM-DD&to=YYYY-MM-DD).
// Fonctions pures : ni base de données ni réseau, elles se testent seules.

export type CareRow = {
  id: number;
  animalId: number;
  type: string;
  title: string;
  date: Date;
  done: boolean;
  animal: { name: string };
};

export type AgendaEvent = {
  id: string;
  title: string;
  date: string;
  status: "todo" | "done" | "late";
  category: string;
  path: string;
};

export const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDay(v: unknown): v is string {
  if (typeof v !== "string" || !ISO_DAY.test(v)) return false;
  const d = new Date(v + "T00:00:00Z");
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

export function buildAgendaFeed(cares: CareRow[], today: string): AgendaEvent[] {
  return cares.map((c) => {
    const date = c.date.toISOString().slice(0, 10);
    return {
      id: `soin-${c.id}`,
      title: `${c.title} : ${c.animal.name}`,
      date,
      status: c.done ? "done" : date < today ? "late" : "todo",
      category: c.type,
      path: `/animaux/${c.animalId}`,
    };
  });
}
