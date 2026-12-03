import { CareIcon, SpeciesIcon } from "@/lib/icons";
import { typeClass } from "@/lib/utils";

// Choix par pictogrammes (boutons radio) : fonctionne sans JavaScript.
export default function Picker({ name, label, options, value, kind }: {
  name: string; label: string; options: string[]; value: string; kind: "species" | "care";
}) {
  return (
    <fieldset className="pickset full">
      <legend>{label}</legend>
      <div className="picker">
        {options.map((o) => (
          <label key={o} className={`pick ${kind === "care" ? typeClass(o) : ""}`}>
            <input type="radio" name={name} value={o} defaultChecked={o === value} required />
            <span>
              {kind === "species" ? <SpeciesIcon name={o} size={28} /> : <CareIcon name={o} size={28} />}
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
