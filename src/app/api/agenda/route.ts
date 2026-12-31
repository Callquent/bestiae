import { prisma } from "@/lib/db";
import { buildAgendaFeed, isValidDay } from "@/lib/agenda-feed";

export const dynamic = "force-dynamic";

const day = (offset: number) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);

// Dates des soins pour l'agenda. Sans from/to : un mois en arrière, six mois en avant.
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const from = q.get("from") ?? day(-31);
  const to = q.get("to") ?? day(186);
  if (!isValidDay(from) || !isValidDay(to) || from > to) {
    return Response.json({ error: "Paramètres from et to attendus au format AAAA-MM-JJ." }, { status: 400 });
  }
  const cares = await prisma.care.findMany({
    where: { date: { gte: new Date(from + "T00:00:00Z"), lte: new Date(to + "T00:00:00Z") } },
    include: { animal: { select: { name: true } } },
    orderBy: { date: "asc" },
  });
  const today = new Date().toISOString().slice(0, 10);
  return Response.json({ events: buildAgendaFeed(cares, today) }, { headers: { "Cache-Control": "no-store" } });
}
