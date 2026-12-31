import AnimalForm from "@/components/animals/AnimalForm";
import { createAnimal } from "@/lib/actions/animals";

export default function Nouveau() {
  return (
    <>
      <h1>Nouvel animal</h1>
      <AnimalForm action={createAnimal} label="Créer la fiche" />
    </>
  );
}
