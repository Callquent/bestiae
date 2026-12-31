import Picker from "@/components/ui/Picker";
import { SPECIES, iso } from "@/lib/utils";

type Defaults = {
  name?: string; species?: string; breed?: string | null; sex?: string | null; birthDate?: Date | null;
  color?: string | null; microchip?: string | null; vet?: string | null; notes?: string | null;
};

export default function AnimalForm({ action, d = {}, label }: { action: (fd: FormData) => void; d?: Defaults; label: string }) {
  return (
    <form action={action} className="form grid">
      <label>Nom<input name="name" required defaultValue={d.name} /></label>
      <Picker name="species" label="Espèce" options={SPECIES} value={d.species ?? "Chien"} kind="species" />
      <label>Race<input name="breed" defaultValue={d.breed ?? ""} /></label>
      <label>Sexe
        <select name="sex" defaultValue={d.sex ?? ""}><option value="">—</option><option>Mâle</option><option>Femelle</option></select>
      </label>
      <label>Date de naissance<input type="date" name="birthDate" defaultValue={iso(d.birthDate)} /></label>
      <label>Robe / couleur<input name="color" defaultValue={d.color ?? ""} /></label>
      <label>N° de puce / tatouage<input name="microchip" defaultValue={d.microchip ?? ""} /></label>
      <label>Vétérinaire<input name="vet" defaultValue={d.vet ?? ""} /></label>
      <label className="full">Photo<input type="file" name="photo" accept="image/*" /></label>
      <label className="full">Remarques (allergies, caractère…)<textarea name="notes" rows={3} defaultValue={d.notes ?? ""} /></label>
      <button className="btn full">{label}</button>
    </form>
  );
}
