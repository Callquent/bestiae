export const CARE_TYPES = ["Vaccin", "Vermifuge", "Antiparasitaire", "Rendez-vous véto", "Toilettage", "Autre"];
export const SPECIES = ["Chien", "Chat", "Cheval", "Lapin", "Oiseau", "Rongeur", "Reptile", "Autre"];

export const fmt = (d: Date) => d.toLocaleDateString("fr-FR");
export const iso = (d: Date | null | undefined) => (d ? d.toISOString().slice(0, 10) : "");
export const img = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/photos/${name}`;

export function age(birth: Date | null) {
  if (!birth) return "";
  const m = Math.max(0, (Date.now() - birth.getTime()) / (30.44 * 864e5));
  if (m < 24) return `${Math.floor(m)} mois`;
  return `${Math.floor(m / 12)} ans`;
}

export const isLate = (d: Date) => d.getTime() < new Date().setHours(0, 0, 0, 0);
export const typeClass = (t: string) => "t-" + t.normalize("NFD").replace(/[^a-zA-Z]/g, "").toLowerCase();
export const isImage = (name: string) => /\.(png|jpe?g|gif|webp|heic|avif)$/i.test(name);
