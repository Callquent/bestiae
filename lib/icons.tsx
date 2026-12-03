import type { ReactNode } from "react";

// Pictogrammes en trait (24x24), colorés par `currentColor`.
const eyes = (...pts: [number, number][]) => pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.9" fill="currentColor" stroke="none" />);

const SPECIES: Record<string, ReactNode> = {
  Chien: (
    <>
      <path d="M6.5 7C3 6.5 2.5 13 5.5 17M17.5 7c3.5-.5 4 6 1 10" />
      <path d="M6.5 8c0-3 2.5-4 5.5-4s5.5 1 5.5 4v5c0 4.5-2.5 7-5.5 7s-5.5-2.5-5.5-7z" />
      {eyes([9.5, 11], [14.5, 11])}
      <path d="M10.5 14.5h3l-1.5 2z" fill="currentColor" />
    </>
  ),
  Chat: (
    <>
      <path d="M5 4l4 4h6l4-4v9c0 4-3 7-7 7s-7-3-7-7z" />
      {eyes([9, 12], [15, 12])}
      <path d="M11 15h2l-1 1.3zM1.5 14l3.5-.5M22.5 14l-3.5-.5" />
    </>
  ),
  Cheval: (
    <>
      <path d="M8 21h10c0-7-1-12-6-16l-1-2.5L9.5 5C7 7 5 10 4.5 13.5L6.5 15l3-2.5C9 15 8.5 18 8 21z" />
      {eyes([10.5, 8.5])}
      <path d="M5.6 13.5h.1" />
    </>
  ),
  Lapin: (
    <>
      <path d="M9.5 10C6.5 4.5 8 2 10 3c1.5 1 1 5 1 7M14.5 10c3-5.5 1.5-8-.5-7-1.5 1-1 5-1 7" />
      <path d="M7 14c0-3 2.5-4 5-4s5 1 5 4c0 4-2.5 6-5 6s-5-2-5-6z" />
      {eyes([10, 14.5], [14, 14.5])}
      <path d="M11.2 16.8h1.6" />
    </>
  ),
  Oiseau: (
    <>
      <path d="M5 15c0-5 4-8 8-7 2-3 6-2 6 1l3 1-3 1c0 5-4 8-9 8-3 0-5-2-5-4z" />
      {eyes([16.5, 8.5])}
      <path d="M8 14c2 2 5 1 6-1" />
    </>
  ),
  Rongeur: (
    <>
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="17" cy="7" r="2.5" />
      <ellipse cx="12" cy="13" rx="8" ry="7" />
      {eyes([9, 12], [15, 12])}
      <path d="M11 15h2l-1 1.2zM12 16.2v1.3" />
    </>
  ),
  Reptile: (
    <>
      <path d="M4 16c0-6 4-9 8-9s8 3 8 9z" />
      <path d="M12 7v9M8 16l1.5-6M16 16l-1.5-6M4 12.5" />
      <path d="M20 13.5c1.8 0 3 .8 3 1.8s-1.2 1.7-3 1.7M7 16v3M16 16v3" />
    </>
  ),
  Autre: (
    <>
      <circle cx="6.5" cy="11" r="1.8" />
      <circle cx="10" cy="7" r="1.8" />
      <circle cx="14" cy="7" r="1.8" />
      <circle cx="17.5" cy="11" r="1.8" />
      <path d="M12 12c-3 0-5 3-4 5.5S11 19 12 19s3 1 4-1.5-1-5.5-4-5.5z" />
    </>
  ),
};

const CARES: Record<string, ReactNode> = {
  Vaccin: (
    <>
      <path d="M15.1 6.1l2.8 2.8-8.5 8.5-2.8-2.8z" />
      <path d="M14 5l5 5M16.5 7.5l3-3M17.5 2.5l4 4M8 16l-4 4" />
    </>
  ),
  Vermifuge: <path d="M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7zM8.5 8.5l7 7" />,
  Antiparasitaire: (
    <>
      <path d="M12 3l7 3v6c0 4.5-3.5 7.5-7 9-3.5-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  "Rendez-vous véto": (
    <>
      <path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3" />
      <circle cx="20" cy="10" r="2" />
    </>
  ),
  Toilettage: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12" />
    </>
  ),
  Autre: <path d="M9 3h6v3H9zM7 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1M9 12h6M9 16h4" />,
};

function Svg({ size, children }: { size: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export const SpeciesIcon = ({ name, size = 24 }: { name: string; size?: number }) => <Svg size={size}>{SPECIES[name] ?? SPECIES.Autre}</Svg>;
export const CareIcon = ({ name, size = 24 }: { name: string; size?: number }) => <Svg size={size}>{CARES[name] ?? CARES.Autre}</Svg>;

export const CalendarIcon = ({ size = 24 }: { size?: number }) => (
  <Svg size={size}><path d="M8 2v4M16 2v4M3 10h18" /><rect x="3" y="4" width="18" height="18" rx="2" /></Svg>
);
export const ArrowIcon = ({ size = 24 }: { size?: number }) => (
  <Svg size={size}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
);

// Pictogrammes d'interface (fiche, onglets, actions).
const UI: Record<string, ReactNode> = {
  pencil: <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  x: <path d="M18 6L6 18M6 6l12 12" />,
  trash: <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  file: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6" />,
  weight: (
    <>
      <circle cx="12" cy="5" r="3" />
      <path d="M6.5 8a2 2 0 0 0-1.9 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.9-2.5L19.4 9.5A2 2 0 0 0 17.5 8z" />
    </>
  ),
  food: <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />,
  idcard: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M5.5 16c.5-2 2-3 3.5-3s3 1 3.5 3M15 10h4M15 14h3" />
    </>
  ),
  tag: (
    <>
      <path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z" />
      <circle cx="7.5" cy="7.5" r=".6" fill="currentColor" />
    </>
  ),
  cake: <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1M2 21h20M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01" />,
  palette: (
    <>
      <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4A1.75 1.75 0 0 1 12 22z" />
      <circle cx="13.5" cy="6.5" r=".6" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".6" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".6" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".6" fill="currentColor" />
    </>
  ),
  chip: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </>
  ),
  note: <path d="M4 4h16v12l-4 4H4zM16 20v-4h4M8 9h8M8 13h4" />,
  mars: <path d="M14 10l6-6M15 4h5v5M10 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />,
  venus: <path d="M12 14v8M9 19h6M12 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />,
};

export const UiIcon = ({ name, size = 22 }: { name: string; size?: number }) => <Svg size={size}>{UI[name] ?? UI.note}</Svg>;
export const SexIcon = ({ sex, size = 22 }: { sex: string; size?: number }) => <UiIcon name={sex === "Femelle" ? "venus" : "mars"} size={size} />;
