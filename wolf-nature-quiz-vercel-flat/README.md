# Wolf Nature Personality Quiz

A standalone Vite + React personality quiz with eight wolf archetypes, local
submission storage, and CSV export.

## Features

- Required name and email gate with email validation
- 12 auto-advancing questions
- Two-column desktop and single-column mobile layouts
- Back navigation with correct score recalculation
- Deterministic tied-score handling
- Illustrated archetype result pages
- Full eight-archetype score breakdown
- Browser `localStorage` submission history
- CSV export containing identity, timestamp, all answers, and all scores

## Local setup

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run test
npm run build
npm run preview
```

The deployable production files are created in `dist/`.

## Deploy to Vercel

The repository root must contain `package.json`, `src`, `public`, and
`vercel.json`.

### Vercel dashboard

1. Push this folder to a Git repository.
2. In Vercel, select **Add New > Project** and import the repository.
3. Vercel should detect **Vite** automatically.
4. Confirm:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Select **Deploy**.

If the repository contains this project inside a `wolf-nature-quiz` subfolder,
open **Project Settings > Build and Deployment > Root Directory**, set it to
`wolf-nature-quiz`, save, and redeploy.

### Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. The included `vercel.json` already defines the Vite build
and output directory.

## Submission storage

Submissions are stored in the current browser under:

```text
wolf-nature-quiz-submissions-v1
```

This is intentionally a backend-free implementation. Records do not sync
between browsers or devices. Use **Export CSV** before clearing browser data.
For organization-wide collection, replace `src/submissions.js` with a database
or form endpoint.

## CSV columns

The export contains:

- Timestamp
- Name
- Email
- Primary archetype and code
- Selected answer for Questions 1-12
- Score for all eight archetypes
