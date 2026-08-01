# Banlolé

**The trust layer for diaspora building. Build home, from anywhere.**

Africans abroad are among the most reliable sources of capital flowing home — into houses,
shops, clinics, boreholes, schools and family compounds. What they lack isn't the money.
It's a trustworthy way to direct it from a distance. Wherever verification is absent, funds
get diverted, projects stall, and the sender can't tell a genuine delay from a quiet theft.

Banlolé closes that gap with three primitives:

- **Verified people** — every agent and contractor is identity-, credential- and reference-checked.
- **Milestone-locked funds** — the budget sits in escrow and releases only against agreed stages.
- **Independent proof of progress** — geo-tagged photos, video and third-party inspection confirm
  real-world progress *before* any money moves.

> Escrow is not the product — it's the mechanism. The product is the sender's confidence that
> money sent from thousands of miles away does exactly what it was sent to do.

Built for the **Intellect Africa Summer Fellowship 2.0** (Diaspora Infrastructure problem).

---

## What's in here

Two surfaces, one story:

### 1. The pitch site — `/`
A deep, editorial marketing page that walks the full argument, mapped to the fellowship's
seven judging pillars:

| Section | Judging pillar |
|---|---|
| Hero + live trust-card | Problem · Presentation |
| The trust gap (4 failure modes) | Problem |
| One mechanism, four moves | Innovation · Execution |
| Everything in one trusted room (features) | Execution |
| "Not just houses" — the infrastructure thesis | Innovation · Scalability |
| Market & whitespace (positioning map + table) | Business |
| Go-to-market (beachhead → proof loop → expansion) | Business · Scalability |
| Impact & value (metrics + survey signals) | Impact |
| Testimonials · FAQ · early-access | Presentation |

### 2. The interactive product demo — `/demo`
A working **Project Trust Room** for a real build (London → Ibadan, ₦42M bungalow). It's not a
mockup — it's stateful:

- Escrow balance split across **released / in-review / locked**, with a live meter.
- A **milestone timeline** with geo-tagged proof for each stage.
- **Approve & release** a milestone and watch the funds move, the next stage advance into review
  with fresh proof, and the **tamper-proof record** update in real time.
- A verified-agent panel and an immutable audit log — the recourse senders never had.

This is the Execution proof: the core mechanism, demonstrated end-to-end in the browser.

---

## Design

An ownable system rather than a template:

- **Palette** — deep ink + warm ivory, a signature **emerald** for *verified / funds / go*, and
  **champagne gold** for *milestones / luxury*.
- **Type** — Fraunces (editorial serif display) + Geist (UI) + Geist Mono (money & data).
- **Self-contained** — all imagery is hand-built SVG (the build-stage "proof photos" included), so
  it renders identically offline with zero external asset requests.
- Accessible motion (respects `prefers-reduced-motion`), responsive down to mobile, and theme-aware.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion.
Both routes are fully static and prerendered.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build && npm start   # production
npm run lint                 # eslint
```

## Structure

```
app/
  page.tsx            Landing (composes the sections below)
  demo/page.tsx       Interactive Project Trust Room
  layout.tsx          Fonts + metadata
  globals.css         Design tokens & utilities
components/
  landing/            Hero, Story, Product, Business, Close sections
  demo/TrustRoom.tsx  The stateful demo
  site/               Nav + Footer
  ui/                 Logo, icons, SVG build scenes, scroll-reveal
lib/
  data.ts             All content, grounded in the problem statement
  format.ts           Currency helpers
```

---

_Survey figures shown in the site are illustrative — diaspora research is ongoing, per the
working problem statement._
