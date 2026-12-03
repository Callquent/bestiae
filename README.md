# Bestiae : carnet de santé des animaux

Next.js 16.4.6 (App Router, Turbopack) + React 19 + Prisma 6.19 + SQLite. Node 20.9 ou plus.

    npm install
    npm run dev        # crée la base (prisma db push) puis lance l'application

Base : `prisma/sante.db`. Photos : `data/uploads/` (servies par `/api/photos/...`).
Compilation : `BASE_PATH=/mon-chemin STANDALONE=1 npm run build`.

## Agenda
`GET /api/agenda?from=AAAA-MM-JJ&to=AAAA-MM-JJ` fournit les soins (vaccins, vermifuges, rendez-vous…) à l'application « agenda ».
Dans Triviae > Liens > Lier des applications : « Agenda reçoit des dates (agenda) de Bestiae ». L'identifiant à l'import est `bestiae`.
