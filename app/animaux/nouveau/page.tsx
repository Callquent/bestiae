import AnimalForm from "@/components/AnimalForm";
import { createAnimal } from "@/lib/actions";

export default function Nouveau() {
  return (
    <>
      <h1>Nouvel animal</h1>
      <AnimalForm action={createAnimal} label="Créer la fiche" />
    </>
  );
}
