"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const UPLOADS = path.join(process.cwd(), "data", "uploads");

async function savePhoto(f: FormDataEntryValue | null) {
  if (!(f instanceof File) || f.size === 0) return null;
  await mkdir(UPLOADS, { recursive: true });
  const ext = (f.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const name = `${randomUUID()}.${ext}`;
  await writeFile(path.join(UPLOADS, name), Buffer.from(await f.arrayBuffer()));
  return name;
}

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const opt = (fd: FormData, k: string) => s(fd, k) || null;
const date = (fd: FormData, k: string) => new Date(s(fd, k) || new Date().toISOString().slice(0, 10));
const refresh = () => revalidatePath("/", "layout");

function animalData(fd: FormData) {
  return {
    name: s(fd, "name"),
    species: s(fd, "species") || "Autre",
    breed: opt(fd, "breed"),
    sex: opt(fd, "sex"),
    birthDate: s(fd, "birthDate") ? new Date(s(fd, "birthDate")) : null,
    color: opt(fd, "color"),
    microchip: opt(fd, "microchip"),
    vet: opt(fd, "vet"),
    notes: opt(fd, "notes"),
  };
}

export async function createAnimal(fd: FormData) {
  const photo = await savePhoto(fd.get("photo"));
  const a = await prisma.animal.create({ data: { ...animalData(fd), photo } });
  refresh();
  redirect(`/animaux/${a.id}`);
}

export async function updateAnimal(id: number, fd: FormData) {
  const photo = await savePhoto(fd.get("photo"));
  await prisma.animal.update({ where: { id }, data: { ...animalData(fd), ...(photo ? { photo } : {}) } });
  refresh();
  redirect(`/animaux/${id}?onglet=fiche`);
}

export async function deleteAnimal(id: number) {
  await prisma.animal.delete({ where: { id } });
  refresh();
  redirect("/");
}

export async function addCare(animalId: number, fd: FormData) {
  const rep = parseInt(s(fd, "repeatDays"));
  await prisma.care.create({
    data: {
      animalId,
      type: s(fd, "type") || "Autre",
      title: s(fd, "title"),
      date: date(fd, "date"),
      repeatDays: rep > 0 ? rep : null,
      notes: opt(fd, "notes"),
    },
  });
  refresh();
  redirect(`/animaux/${animalId}?onglet=soins`);
}

export async function toggleCare(id: number) {
  const c = await prisma.care.findUnique({ where: { id } });
  if (!c) return;
  await prisma.care.update({ where: { id }, data: { done: !c.done } });
  if (!c.done && c.repeatDays) {
    const next = new Date(c.date.getTime() + c.repeatDays * 864e5);
    await prisma.care.create({
      data: { animalId: c.animalId, type: c.type, title: c.title, date: next, repeatDays: c.repeatDays, notes: c.notes },
    });
  }
  refresh();
}

export async function deleteCare(id: number) {
  await prisma.care.delete({ where: { id } });
  refresh();
}

export async function addRecord(animalId: number, fd: FormData) {
  const photo = await savePhoto(fd.get("photo"));
  await prisma.medicalRecord.create({
    data: { animalId, date: date(fd, "date"), title: s(fd, "title"), description: opt(fd, "description"), vet: opt(fd, "vet"), photo },
  });
  refresh();
  redirect(`/animaux/${animalId}?onglet=documents`);
}

export async function deleteRecord(id: number) {
  await prisma.medicalRecord.delete({ where: { id } });
  refresh();
}

export async function addWeight(animalId: number, fd: FormData) {
  const kg = parseFloat(s(fd, "kg").replace(",", "."));
  if (isNaN(kg)) return;
  await prisma.weight.create({ data: { animalId, date: date(fd, "date"), kg } });
  refresh();
}

export async function deleteWeight(id: number) {
  await prisma.weight.delete({ where: { id } });
  refresh();
}

export async function addFood(animalId: number, fd: FormData) {
  const meals = parseInt(s(fd, "meals"));
  await prisma.food.create({
    data: { animalId, name: s(fd, "name"), brand: opt(fd, "brand"), quantity: opt(fd, "quantity"), meals: meals > 0 ? meals : null, notes: opt(fd, "notes") },
  });
  refresh();
  redirect(`/animaux/${animalId}?onglet=nourriture`);
}

export async function deleteFood(id: number) {
  await prisma.food.delete({ where: { id } });
  refresh();
}
