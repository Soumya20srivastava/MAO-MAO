# MAOMAO — Botanical Apothecary

An interactive botanical apothecary and plant knowledge library. Identify specimens, explore traditional uses, and ask questions grounded in real botanical sources.

**Live:** [Deploy to Vercel](#deploy)

---

## Features

| Feature | Status |
|---|---|
| Homepage — botanical hero, animated cherry tree, petal drift | ✅ |
| Herbarium grid — 20 plants, live search, tag filters | ✅ |
| Plant profile pages — uses, evidence levels, safety, sources | ✅ |
| `/identify` — PlantNet API image identification | ✅ |
| `/ask` — RAG Q&A (retrieval + Claude) | ✅ |
| `/explore` — topic browsing | ✅ |
| `/journal` — save plants, add notes (Supabase auth) | ✅ |
| GSAP animations — hero entrance, petal drift, scroll reveals | ✅ |
| Three.js particle field | ✅ |
| Smooth scroll (Lenis) | ✅ |

---

## Tech Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — custom design system (Cormorant Garamond + Jost)
- **Supabase** — Postgres + Row Level Security + Auth (magic link)
- **PlantNet API** — specimen identification
- **Anthropic Claude** — RAG-based Q&A
- **GSAP** — animations
- **Three.js** — particle field
- **Lenis** — smooth scroll

---

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/soumya20srivastava/maomao-app.git
cd maomao-app
npm install
```

### 2. Environment variables

Copy the example and fill in your keys:

```bash
cp .env.local.example .env.local
```

| Variable | Required | Where to get it |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Stage 4+ | supabase.com → project → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Stage 4+ | same |
| `SUPABASE_SERVICE_ROLE_KEY` | Seed script only | same — **never expose client-side** |
| `PLANTNET_API_KEY` | `/identify` | my.plantnet.org |
| `ANTHROPIC_API_KEY` | `/ask` AI mode | console.anthropic.com |

### 3. Run the database migration

In the Supabase SQL Editor, run the contents of:
```
supabase/migrations/001_initial_schema.sql
```

### 4. Seed the database

```bash
npm run seed
```

### 5. Start dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploy

### Vercel (recommended)

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Add all environment variables in Vercel dashboard → Settings → Environment Variables
4. Deploy

> The `SUPABASE_SERVICE_ROLE_KEY` must be added as a **non-NEXT_PUBLIC** env var — Vercel keeps it server-side only.

---

## Evidence Levels

All plant uses are tagged with one of three evidence levels:

| Level | Meaning |
|---|---|
| 🟤 Traditional Use | Recorded in historical or ethnobotanical sources only |
| 🟡 Preliminary Evidence | Early or in vitro studies — promising, not yet replicated at scale |
| 🟢 Established Evidence | Multiple peer-reviewed human studies |

---

## Disclaimer

All content is for educational purposes only. Nothing on this site constitutes medical advice, diagnosis, or treatment recommendations. Always consult a qualified healthcare professional before using any plant-based remedy.

**Sources:** NIH/NCCIH · PubMed · Kew POWO · USDA Plants Database
