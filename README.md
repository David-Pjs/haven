# Haven

A quiet companion for the moments that matter. Built with Gemma for the **Build with Gemma: GDGoc LASU** hackathon (Healthcare & Well-being track).

**Live demo:** https://haven-gdg.vercel.app

## What it does

Two focused features, both genuinely built around Gemma's on-device/offline/private capabilities:

### First Aid
Describe an emergency in plain language (English or Nigerian Pidgin) and get immediate, triage-classified first-aid steps. Not a diagnosis, not a chatbot — grounded guidance for the seconds that matter.

### Food Snap
Photograph a meal and Gemma (multimodal) identifies the actual Nigerian dish — jollof, garri, amala, akara, suya, indomie — foods mainstream calorie-tracking apps don't recognize. Returns an honest nutrition read and one realistic, affordable swap. Gamified with a streak.

## How Gemma is used

| Feature | Gemma capability | Why it matters |
|---|---|---|
| First Aid | Structured JSON reasoning over injected reference material (lightweight RAG) | Model classifies urgency and generates steps grounded in cited first-aid guidelines, not free recall |
| Food Snap | Multimodal (vision) | Identifies food directly from a photo — no separate OCR/classification pipeline |
| Both | Provider-agnostic client | The app doesn't care whether Gemma runs via a hosted API or fully offline on-device |

### Safety-first design (not decoration — this shapes the architecture)

- **Grounded, not freely generated:** First Aid steps are based on condensed excerpts from IFRC/WHO first-aid guidelines, keyword-matched to the situation and injected into the model's context. The source is cited in the UI.
- **Deterministic safety floor:** if the user's description contains known danger-sign keywords, the danger level is forced to the most cautious classification regardless of what the model output — the model can escalate caution, never downgrade it.
- **Schema-validated everything:** every model response is validated (Zod) before reaching the UI. Malformed output never surfaces — a safe hardcoded fallback is shown instead.
- **No LLM guessing on real-world facts:** nearby-hospital lookup does *not* ask Gemma to recall hospital names/locations (a real hallucination risk in an emergency). It queries OpenStreetMap's Overpass API directly — real, verified geospatial data.
- **Low temperature (0.2)** on the First Aid path specifically, prioritizing consistency over creativity.

## Architecture

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4. Framer Motion for animation, `@mojs/core` for the streak burst effect.

```
lib/gemma.ts        Provider-swap Gemma client: OpenRouter (primary) → automatic
                     retry → local Ollama fallback. The app never hardcodes where
                     Gemma runs.
lib/schemas.ts       Zod schemas — every model response is validated before trust.
lib/first-aid-reference.ts   Curated, cited first-aid guideline excerpts (RAG source).
app/api/first-aid/route.ts   Danger classification + steps, safety floor, citation.
app/api/food-snap/route.ts   Multimodal food recognition + swap suggestion.
app/api/nearby-hospitals/route.ts   Deterministic geospatial lookup (Overpass API).
```

API keys are read from environment variables and only ever touched server-side — never exposed to the client.

## Running locally

```bash
npm install
cp .env.local.example .env.local   # fill in your own keys
npm run dev
```

Required env vars (see `.env.local.example`):

- `GEMMA_PROVIDER` — `openrouter` (recommended) or `ollama_local` for a fully offline run
- `OPENROUTER_API_KEY` — from [openrouter.ai/keys](https://openrouter.ai/keys)
- For a fully offline demo: [Ollama](https://ollama.com) running locally with `ollama pull gemma3:1b`, set `GEMMA_PROVIDER=ollama_local`

## Why this problem

Existing health and nutrition apps are built around a Western default — foreign foods, hospital-first assumptions, constant connectivity. Haven is built for the reality of using a phone in Nigeria: patchy or no signal, data that costs real money, and food that isn't in anyone else's database. It's designed to work exactly when it's needed most — offline.
