<p align="center"><img src="public/logo.svg" width="96" alt="Logo Bestiae"></p>

# Bestiae

**Le carnet de santé de vos animaux.**

## Fonctionnalités

- Une fiche par animal : informations, soins, documents, poids et nourriture.
- Soins à venir ou en retard sur le tableau de bord.
- Calendrier mensuel des soins.

## Aperçu

*Captures réalisées avec des données de démonstration.*

### Tableau de bord

![Tableau de bord](docs/captures/accueil.png)

### Fiche d’un animal

![Fiche d’un animal](docs/captures/fiche.png)

### Calendrier

![Calendrier](docs/captures/calendrier.png)

### Sur téléphone

<p align="center"><img src="docs/captures/mobile.png" width="300" alt="Bestiae sur téléphone"></p>

## Démarrage

```bash
npm install
npm run dev
```

| Commande | Action |
| --- | --- |
| `npm run dev` | `prisma db push && next dev` |
| `npm run build` | `prisma generate && next build` |
| `npm run start` | `prisma db push && next start` |
| `npm run postinstall` | `prisma generate` |

## Documentation technique

Next.js 16.4.6 (App Router, Turbopack) + React 19 + Prisma 6.19 + SQLite. Node 20.9 ou plus.

    npm install
    npm run dev        # crée la base (prisma db push) puis lance l'application

Base : `prisma/sante.db`. Photos : `data/uploads/` (servies par `/api/photos/...`).
Compilation : `BASE_PATH=/mon-chemin STANDALONE=1 npm run build`.

### Agenda
`GET /api/agenda?from=AAAA-MM-JJ&to=AAAA-MM-JJ` fournit les soins (vaccins, vermifuges, rendez-vous…) à l'application « agenda ».
Dans Triviae > Liens > Lier des applications : « Agenda reçoit des dates (agenda) de Bestiae ». L'identifiant à l'import est `bestiae`.
