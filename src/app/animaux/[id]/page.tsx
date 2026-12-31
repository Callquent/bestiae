import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import * as A from "@/lib/actions/animals";
import AnimalForm from "@/components/animals/AnimalForm";
import Picker from "@/components/ui/Picker";
import { CareIcon, SexIcon, SpeciesIcon, UiIcon } from "@/components/ui/Icons";
import { CARE_TYPES, age, fmt, img, iso, isImage, isLate, typeClass } from "@/lib/utils";

export const dynamic = "force-dynamic";

const TABS = [
  ["fiche", "Fiche"],
  ["soins", "Soins"],
  ["documents", "Documents"],
  ["poids", "Poids"],
  ["nourriture", "Nourriture"],
] as const;

function TabIcon({ k }: { k: string }) {
  if (k === "soins") return <CareIcon name="Vaccin" size={18} />;
  const name = { fiche: "idcard", documents: "file", poids: "weight", nourriture: "food" }[k] ?? "note";
  return <UiIcon name={name} size={18} />;
}

function Del({ action }: { action: () => void }) {
  return (
    <form action={action}>
      <button className="iconlink" aria-label="Supprimer" title="Supprimer"><UiIcon name="trash" size={18} /></button>
    </form>
  );
}

// Bouton à pictogramme qui ouvre / ferme un panneau (état dans l'adresse, sans JavaScript).
function Toggle({ href, open, label, icon = "plus" }: { href: string; open: boolean; label: string; icon?: string }) {
  return (
    <Link href={href} scroll={false} className={`iconbtn ${open ? "on" : ""}`}>
      <UiIcon name={open ? "x" : icon} size={18} />{open ? "Fermer" : label}
    </Link>
  );
}

function Fact({ icon, label, value, wide }: { icon: ReactNode; label: string; value: ReactNode; wide?: boolean }) {
  return (
    <div className={`fact ${wide ? "wide" : ""}`}>
      <span className="ico">{icon}</span>
      <div><small>{label}</small><strong>{value}</strong></div>
    </div>
  );
}

function WeightChart({ points }: { points: { date: Date; kg: number }[] }) {
  if (points.length < 2) return null;
  const W = 600, H = 160, P = 28;
  const t0 = points[0].date.getTime(), t1 = points[points.length - 1].date.getTime();
  const kgs = points.map((p) => p.kg);
  const lo = Math.min(...kgs), hi = Math.max(...kgs), span = hi - lo || 1;
  const x = (t: number) => P + ((t - t0) / (t1 - t0 || 1)) * (W - 2 * P);
  const y = (k: number) => H - P - ((k - lo) / span) * (H - 2 * P);
  const line = points.map((p) => `${x(p.date.getTime())},${y(p.kg)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Courbe de poids">
      <polyline points={line} fill="none" stroke="var(--teal)" strokeWidth="2.5" />
      {points.map((p, i) => <circle key={i} cx={x(p.date.getTime())} cy={y(p.kg)} r="4" fill="var(--teal)" />)}
      <text x={P} y={14} fontSize="12" fill="var(--muted)">{hi} kg</text>
      <text x={P} y={H - 6} fontSize="12" fill="var(--muted)">{lo} kg</text>
    </svg>
  );
}

export default async function Fiche({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ onglet?: string; ajouter?: string; modifier?: string }>;
}) {
  const id = Number((await params).id);
  const { onglet, ajouter, modifier } = await searchParams;
  const a = await prisma.animal.findUnique({
    where: { id },
    include: {
      cares: { orderBy: { date: "asc" } },
      records: { orderBy: { date: "desc" } },
      weights: { orderBy: { date: "asc" } },
      foods: true,
    },
  });
  if (!a) notFound();

  const tab = TABS.find((t) => t[0] === onglet)?.[0] ?? "fiche";
  const base = (k: string) => `/animaux/${id}?onglet=${k}`;
  const adding = ajouter === "1";
  const editing = modifier === "1" && tab === "fiche";
  const today = iso(new Date());
  const todo = a.cares.filter((c) => !c.done);
  const late = todo.filter((c) => isLate(c.date)).length;
  const done = a.cares.filter((c) => c.done).reverse();
  const last = a.weights[a.weights.length - 1];
  const count: Record<string, { n: number; red?: boolean } | undefined> = {
    soins: todo.length ? { n: late || todo.length, red: late > 0 } : undefined,
    documents: a.records.length ? { n: a.records.length } : undefined,
  };

  return (
    <>
      <div className="head">
        {a.photo ? <img src={img(a.photo)} alt={a.name} className="avatar" /> : <div className="avatar ph"><SpeciesIcon name={a.species} size={48} /></div>}
        <div className="grow">
          <h1><span className="sp"><SpeciesIcon name={a.species} size={28} /></span>{a.name}</h1>
          <p className="muted">{[a.species, a.breed, a.sex, age(a.birthDate), last && `${last.kg} kg`].filter(Boolean).join(", ")}</p>
        </div>
        <Toggle href={editing ? base("fiche") : `${base("fiche")}&modifier=1`} open={editing} label="Modifier" icon="pencil" />
      </div>

      <nav className="tabs" aria-label="Sections de la fiche">
        {TABS.map(([k, label]) => (
          <Link key={k} href={base(k)} scroll={false} className={k === tab ? "on" : ""} aria-current={k === tab ? "page" : undefined}>
            <TabIcon k={k} />{label}
            {count[k] && <span className={`badge ${count[k]!.red ? "red" : ""}`}>{count[k]!.n}</span>}
          </Link>
        ))}
      </nav>

      {tab === "fiche" && (editing ? (
        <div className="panel">
          <AnimalForm action={A.updateAnimal.bind(null, id)} d={a} label="Enregistrer" />
          <form action={A.deleteAnimal.bind(null, id)} className="form">
            <button className="iconbtn danger"><UiIcon name="trash" size={18} />Supprimer cet animal et tout son carnet</button>
          </form>
        </div>
      ) : (
        <div className="facts">
          <Fact icon={<SpeciesIcon name={a.species} />} label="Espèce" value={a.species} />
          {a.breed && <Fact icon={<UiIcon name="tag" />} label="Race" value={a.breed} />}
          {a.sex && <Fact icon={<SexIcon sex={a.sex} />} label="Sexe" value={a.sex} />}
          {a.birthDate && <Fact icon={<UiIcon name="cake" />} label="Naissance" value={`${fmt(a.birthDate)} (${age(a.birthDate)})`} />}
          {a.color && <Fact icon={<UiIcon name="palette" />} label="Robe" value={a.color} />}
          {a.microchip && <Fact icon={<UiIcon name="chip" />} label="Puce / tatouage" value={a.microchip} />}
          {a.vet && <Fact icon={<CareIcon name="Rendez-vous véto" />} label="Vétérinaire" value={a.vet} />}
          {last && <Fact icon={<UiIcon name="weight" />} label="Dernier poids" value={`${last.kg} kg (${fmt(last.date)})`} />}
          {a.notes && <Fact wide icon={<UiIcon name="note" />} label="Remarques" value={a.notes} />}
        </div>
      ))}

      {tab === "soins" && (
        <>
          <div className="bar">
            <h2>Soins</h2>
            {a.cares.length > 0 && <Toggle href={adding ? base("soins") : `${base("soins")}&ajouter=1`} open={adding} label="Planifier un soin" />}
          </div>
          {(adding || a.cares.length === 0) && (
            <div className="panel">
              <form action={A.addCare.bind(null, id)} className="form grid">
                <Picker name="type" label="Type de soin" options={CARE_TYPES} value="Vaccin" kind="care" />
                <label>Intitulé<input name="title" required placeholder="Rappel de vaccin" /></label>
                <label>Date<input type="date" name="date" defaultValue={today} required /></label>
                <label>Répéter tous les (jours)<input type="number" name="repeatDays" min="1" placeholder="365" /></label>
                <label>Notes<input name="notes" /></label>
                <button className="btn full">Ajouter le soin</button>
              </form>
            </div>
          )}
          {todo.length > 0 && <h3 className="sub">À venir</h3>}
          <ul className="list">
            {todo.map((c) => (
              <li key={c.id} className={typeClass(c.type)}>
                <div className="item">
                  <span className="ico"><CareIcon name={c.type} /></span>
                  <div>
                    <strong>{c.title}</strong>
                    <span className={isLate(c.date) ? "late" : "muted"}>
                      {isLate(c.date) ? "En retard : " : ""}{fmt(c.date)} · {c.type}{c.repeatDays ? ` · tous les ${c.repeatDays} jours` : ""}
                    </span>
                    {c.notes && <span className="muted">{c.notes}</span>}
                  </div>
                </div>
                <div className="row">
                  <form action={A.toggleCare.bind(null, c.id)}><button className="btn small"><UiIcon name="check" size={16} />Fait</button></form>
                  <Del action={A.deleteCare.bind(null, c.id)} />
                </div>
              </li>
            ))}
          </ul>
          {done.length > 0 && <h3 className="sub">Faits</h3>}
          <ul className="list">
            {done.slice(0, 8).map((c) => (
              <li key={c.id} className={`${typeClass(c.type)} fade`}>
                <div className="item">
                  <span className="ico"><CareIcon name={c.type} /></span>
                  <div><strong>{c.title}</strong><span className="muted">Fait · prévu le {fmt(c.date)}</span></div>
                </div>
                <div className="row">
                  <form action={A.toggleCare.bind(null, c.id)}><button className="link">Rouvrir</button></form>
                  <Del action={A.deleteCare.bind(null, c.id)} />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {tab === "documents" && (
        <>
          <div className="bar">
            <h2>Documents</h2>
            {a.records.length > 0 && <Toggle href={adding ? base("documents") : `${base("documents")}&ajouter=1`} open={adding} label="Ajouter un document" />}
          </div>
          {(adding || a.records.length === 0) && (
            <div className="panel">
              <form action={A.addRecord.bind(null, id)} className="form grid">
                <label>Date<input type="date" name="date" defaultValue={today} required /></label>
                <label>Titre<input name="title" required placeholder="Ordonnance, analyse, radio, consultation…" /></label>
                <label>Vétérinaire<input name="vet" defaultValue={a.vet ?? ""} /></label>
                <label>Photo ou PDF<input type="file" name="photo" accept="image/*,application/pdf" /></label>
                <label className="full">Notes (diagnostic, traitement)<textarea name="description" rows={3} /></label>
                <button className="btn full">Enregistrer</button>
              </form>
            </div>
          )}
          <ul className="list">
            {a.records.length === 0 && <li className="empty">Aucun document enregistré.</li>}
            {a.records.map((r) => (
              <li key={r.id} className="t-rendezvousveto">
                <div className="item">
                  <span className="ico"><UiIcon name="file" /></span>
                  <div>
                    <strong>{r.title}</strong>
                    <span className="muted">{fmt(r.date)}{r.vet ? ` · ${r.vet}` : ""}</span>
                    {r.description && <p>{r.description}</p>}
                    {r.photo && (isImage(r.photo)
                      ? <a href={img(r.photo)} target="_blank"><img src={img(r.photo)} alt={r.title} className="thumb" /></a>
                      : <a href={img(r.photo)} target="_blank" className="doc"><UiIcon name="file" size={16} />Ouvrir le document</a>)}
                  </div>
                </div>
                <Del action={A.deleteRecord.bind(null, r.id)} />
              </li>
            ))}
          </ul>
        </>
      )}

      {tab === "poids" && (
        <>
          <div className="bar"><h2>Suivi du poids</h2></div>
          <form action={A.addWeight.bind(null, id)} className="form inline">
            <input type="date" name="date" defaultValue={today} required aria-label="Date" />
            <input name="kg" inputMode="decimal" placeholder="Poids en kg" required aria-label="Poids en kg" />
            <button className="btn"><UiIcon name="plus" size={16} />Ajouter</button>
          </form>
          <WeightChart points={a.weights} />
          <ul className="list">
            {a.weights.length === 0 && <li className="empty">Aucune pesée enregistrée.</li>}
            {[...a.weights].reverse().slice(0, 12).map((w) => (
              <li key={w.id}>
                <div className="item"><span className="ico"><UiIcon name="weight" /></span><div><strong>{w.kg} kg</strong><span className="muted">{fmt(w.date)}</span></div></div>
                <Del action={A.deleteWeight.bind(null, w.id)} />
              </li>
            ))}
          </ul>
        </>
      )}

      {tab === "nourriture" && (
        <>
          <div className="bar">
            <h2>Nourriture</h2>
            {a.foods.length > 0 && <Toggle href={adding ? base("nourriture") : `${base("nourriture")}&ajouter=1`} open={adding} label="Ajouter une ration" />}
          </div>
          {(adding || a.foods.length === 0) && (
            <div className="panel">
              <form action={A.addFood.bind(null, id)} className="form grid">
                <label>Aliment<input name="name" required placeholder="Croquettes, foin, pâtée…" /></label>
                <label>Marque<input name="brand" /></label>
                <label>Quantité<input name="quantity" placeholder="150 g par repas" /></label>
                <label>Repas par jour<input type="number" name="meals" min="1" /></label>
                <label className="full">Notes (complément, régime)<input name="notes" /></label>
                <button className="btn full">Ajouter</button>
              </form>
            </div>
          )}
          <ul className="list">
            {a.foods.length === 0 && <li className="empty">Aucune ration enregistrée.</li>}
            {a.foods.map((f) => (
              <li key={f.id}>
                <div className="item">
                  <span className="ico"><UiIcon name="food" /></span>
                  <div>
                    <strong>{f.name}</strong>{f.brand && <> ({f.brand})</>}
                    <span className="muted">{[f.quantity, f.meals && `${f.meals} repas par jour`].filter(Boolean).join(" · ")}</span>
                    {f.notes && <span className="muted">{f.notes}</span>}
                  </div>
                </div>
                <Del action={A.deleteFood.bind(null, f.id)} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
