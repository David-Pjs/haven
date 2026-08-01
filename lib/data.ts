// ============================================================
// Banlolé — content model
// Everything the marketing site and pitch renders, grounded in
// the Diaspora Infrastructure problem statement.
// Survey figures are marked illustrative (research is ongoing).
// ============================================================

export const brand = {
  name: "Banlolé",
  plain: "Banlole",
  tagline: "Build home, from anywhere.",
  promise: "The trust layer for diaspora building.",
  mechanism: ["Verified people", "Milestone-locked funds", "Independent proof of progress"],
  corridor: "London → Ibadan",
  fee: "2–3%",
};

// The four failure modes (Problem statement §2 table)
export const failures = [
  {
    key: "trust",
    label: "Trust",
    title: "You can't tell who's real",
    body: "The person managing your build on the ground may not be legitimate, competent, or still working in your interest once the money lands.",
  },
  {
    key: "fragmentation",
    label: "Fragmentation",
    title: "Everything lives in scattered chats",
    body: "Coordination happens across phone calls, WhatsApp threads and bank transfers — with no single record either side can rely on.",
  },
  {
    key: "visibility",
    label: "Visibility",
    title: "You fund blind",
    body: "Once money is sent, you have no independent, real-time view of whether it was used as agreed — or whether reported progress is real progress.",
  },
  {
    key: "recourse",
    label: "Recourse",
    title: "No way to intervene",
    body: "When funds are diverted or work stalls, you're thousands of miles away with no practical way to step in or recover the loss.",
  },
] as const;

// The mechanism, as four steps
export const steps = [
  {
    n: "01",
    kicker: "Verify",
    title: "Vetted people only",
    body: "Every agent and contractor is identity-checked, credential-checked and rated by past diaspora clients before they can touch a project.",
    solves: "Trust",
  },
  {
    n: "02",
    kicker: "Fund",
    title: "Money enters escrow, not a pocket",
    body: "Your budget is held on Banlolé and split across agreed milestones — never handed over in large, unsupervised chunks.",
    solves: "Trust · Recourse",
  },
  {
    n: "03",
    kicker: "Prove",
    title: "Progress is proven, not claimed",
    body: "Geo-tagged photos, video walkthroughs and independent inspection confirm real-world progress before any funds move.",
    solves: "Visibility",
  },
  {
    n: "04",
    kicker: "Release",
    title: "You approve. Then it releases.",
    body: "See the same live view as your agent — budget spent, stage reached, what's next — and release each milestone only when you're satisfied.",
    solves: "Visibility · Fragmentation",
  },
] as const;

// Feature deep-dive (Problem statement §3 table)
export const features = [
  {
    icon: "shield",
    title: "Verified agent & contractor profiles",
    body: "Identity-checked, credential-checked, and rated by past diaspora clients before they can take on a project.",
    solves: "Trust",
  },
  {
    icon: "workspace",
    title: "Shared project workspace",
    body: "One space per project holding the agreed scope, budget, documents and full history — replacing scattered calls and threads.",
    solves: "Fragmentation",
  },
  {
    icon: "escrow",
    title: "Milestone-based escrow",
    body: "Funds are held and released only as each agreed stage is confirmed, not handed over up front.",
    solves: "Trust · Recourse",
  },
  {
    icon: "camera",
    title: "Independent progress proof",
    body: "Geo-tagged photos, video walkthroughs or third-party inspection confirm real progress before funds move.",
    solves: "Visibility",
  },
  {
    icon: "live",
    title: "Live status tracking",
    body: "Both sender and agent see the same real-time view of budget spent, stage reached and outstanding actions.",
    solves: "Visibility · Fragmentation",
  },
  {
    icon: "ledger",
    title: "Tamper-proof record",
    body: "Every approval, release and proof is written to one immutable timeline — the recourse you never had before.",
    solves: "Recourse",
  },
] as const;

// "Not just houses" — the infrastructure thesis (§1, §7)
export const assetTypes = [
  { icon: "house", label: "Family home", note: "Where diaspora capital is largest and most exposed." },
  { icon: "shop", label: "Shop / storefront", note: "Income-generating property back home." },
  { icon: "clinic", label: "Small clinic", note: "Community health infrastructure." },
  { icon: "borehole", label: "Borehole & water", note: "Shared utility for a compound or street." },
  { icon: "school", label: "School block", note: "Hometown association projects." },
  { icon: "compound", label: "Family compound", note: "Multi-year, multi-sender builds." },
] as const;

// Competitor analysis (§4 table)
export const competitors = [
  {
    name: "DiasporaBuild",
    model: "Marketplace of vetted contractors + escrow wallet + daily tracker.",
    gap: "Construction-only. A single vertical, not a general trust layer.",
    multiAsset: false,
    selfServe: true,
  },
  {
    name: "House of Diaspora",
    model: "Full-service, high-touch construction PM for the Kenyan diaspora.",
    gap: "Managed service, not software. Single country, hard to scale.",
    multiAsset: false,
    selfServe: false,
  },
  {
    name: "Propera",
    model: "Connects investors to verified developers with trust scores.",
    gap: "Built around institutional developers — not family builds.",
    multiAsset: false,
    selfServe: true,
  },
  {
    name: "Escrow Africa",
    model: "General-purpose escrow for real estate, contracts, vehicles.",
    gap: "A neutral tool, not tailored to diaspora build workflows.",
    multiAsset: true,
    selfServe: true,
  },
  {
    name: "Banlolé",
    model: "Self-serve trust layer: verified people, milestone escrow, independent proof — across asset types.",
    gap: "Narrow enough to earn trust fast, broad enough to grow beyond housing.",
    multiAsset: true,
    selfServe: true,
    us: true,
  },
] as const;

// Go-to-market (§5 table)
export const gtm = [
  {
    phase: "Beachhead",
    title: "One corridor, one build type",
    body: "UK-based Nigerian diaspora funding residential builds in Ibadan — so trust and vetting quality stay tightly controlled before we widen.",
  },
  {
    phase: "Trust seeding",
    title: "Hand-vet the first cohort",
    body: "We onboard a small pool of agents directly rather than opening the marketplace. Early trust is the product; it's easier to protect small.",
  },
  {
    phase: "Distribution",
    title: "Meet the diaspora where they gather",
    body: "WhatsApp and Facebook diaspora groups, church and hometown associations, and referral partnerships with remittance platforms.",
  },
  {
    phase: "Proof loop",
    title: "Every finished build sells the next",
    body: "Each completed milestone becomes a before/after case study with an on-time delivery record — delivered trust becomes acquisition content.",
  },
  {
    phase: "Expansion",
    title: "Depth before breadth",
    body: "Once a corridor is trusted, extend to adjacent assets — shops, community projects — before new countries.",
  },
] as const;

// Impact metrics — illustrative targets + survey signals (§6, §7)
export const metrics = [
  { value: "$95B+", label: "Sent to Sub-Saharan Africa in remittances a year", foot: "World Bank, 2023" },
  { value: "2–3%", label: "Platform fee our survey rated reasonable for verified escrow", foot: "Illustrative — survey ongoing" },
  { value: "0", label: "Funds released without proof of progress", foot: "By design" },
  { value: "100%", label: "Of every project written to one tamper-proof record", foot: "By design" },
] as const;

export const surveySignals = [
  { stat: "4 in 5", body: "diaspora respondents would use a verified, milestone-based platform.", tag: "Willingness to adopt" },
  { stat: "“No reliable way”", body: "the most common answer for how senders confirm progress today.", tag: "Current coping" },
  { stat: "Held-until-confirmed", body: "the top-ranked trust factor — money released only when work is confirmed.", tag: "Trust factor" },
];

// Testimonials — diaspora voices (composite, illustrative)
export const testimonials = [
  {
    quote:
      "I sent money for a foundation and got three months of excuses and one blurry photo. With Banlolé the funds don't move until I can see the block-work myself.",
    name: "Tunde A.",
    role: "NHS nurse · Manchester → Osun",
    initials: "TA",
  },
  {
    quote:
      "My uncle managed our compound build for years. Nobody was stealing — but nobody could prove it either. This gives the whole family one honest record.",
    name: "Amara O.",
    role: "Product manager · Toronto → Enugu",
    initials: "AO",
  },
  {
    quote:
      "As the contractor, being verified is the point. Diaspora clients trust me faster, and I get paid the day a milestone is approved — no chasing.",
    name: "Kingsley E.",
    role: "Verified builder · Ibadan",
    initials: "KE",
  },
];

export const faqs = [
  {
    q: "Is Banlolé holding my money? Isn't that risky?",
    a: "Escrow is the mechanism, not the product. Funds sit with a regulated escrow partner and are ring-fenced per project — Banlolé only instructs a release once you approve a proven milestone. We never co-mingle or lend out your build budget.",
  },
  {
    q: "What stops an agent from faking progress photos?",
    a: "Proof is geo-tagged and time-stamped at capture, and high-value milestones require an independent third-party inspection before release. A photo from the wrong location or a stale timestamp simply can't unlock funds.",
  },
  {
    q: "What if there's a genuine dispute?",
    a: "Because every approval, release and proof lives on one tamper-proof timeline, disputes start from shared facts — not one person's word. Funds for the disputed milestone stay locked while it's resolved, so you always have recourse.",
  },
  {
    q: "Is this only for building houses?",
    a: "No — that's the whole thesis. The same mechanism (verified people, milestone-locked funds, independent proof) works for a shop, a clinic, a borehole or a school block. Property is just where diaspora capital is largest and most exposed, so we start there.",
  },
  {
    q: "Which corridor are you starting with?",
    a: "UK-based Nigerian diaspora funding residential builds in Ibadan. We keep the first cohort of agents small and hand-vetted so trust quality stays high before we expand.",
  },
];

// ---- Interactive demo: a real project's trust room ----
export type MilestoneStatus = "released" | "in_review" | "locked";

export interface Milestone {
  id: string;
  title: string;
  stage: string;
  amount: number; // in local currency (₦)
  status: MilestoneStatus;
  proof?: {
    inspector: string;
    gps: string;
    when: string;
    caption: string;
    scene: "foundation" | "blocks" | "roof" | "finish";
  };
}

export const demoProject = {
  title: "3-Bedroom Bungalow",
  location: "Akobo, Ibadan · Oyo State",
  corridor: "London, UK → Ibadan, NG",
  currency: "₦",
  budget: 42_000_000,
  sender: { name: "Folake Adeyemi", role: "Sender · London", initials: "FA" },
  agent: {
    name: "Kingsley Eze",
    role: "Verified site agent · Ibadan",
    initials: "KE",
    rating: 4.9,
    projects: 23,
    checks: ["Government ID", "CAC business reg.", "5 diaspora references", "On-site since 2019"],
  },
  milestones: [
    {
      id: "m1",
      title: "Site clearing & setting out",
      stage: "Stage 1 of 6",
      amount: 3_200_000,
      status: "released",
      proof: {
        inspector: "Banlolé field inspector",
        gps: "7.4179° N, 3.9470° E",
        when: "12 May 2026 · 10:24",
        caption: "Plot cleared, corners pegged and profiled to the approved survey.",
        scene: "foundation",
      },
    },
    {
      id: "m2",
      title: "Foundation & German floor",
      stage: "Stage 2 of 6",
      amount: 7_400_000,
      status: "released",
      proof: {
        inspector: "Eng. Bola Ade (independent)",
        gps: "7.4179° N, 3.9470° E",
        when: "9 Jun 2026 · 16:05",
        caption: "Strip foundation cured, DPC laid, oversite concrete cast and levelled.",
        scene: "foundation",
      },
    },
    {
      id: "m3",
      title: "Block-work to lintel level",
      stage: "Stage 3 of 6",
      amount: 9_800_000,
      status: "in_review",
      proof: {
        inspector: "Eng. Bola Ade (independent)",
        gps: "7.4180° N, 3.9471° E",
        when: "28 Jul 2026 · 09:12",
        caption: "All external and internal walls raised to lintel, openings framed. Awaiting your release.",
        scene: "blocks",
      },
    },
    {
      id: "m4",
      title: "Roofing & fascia",
      stage: "Stage 4 of 6",
      amount: 8_600_000,
      status: "locked",
    },
    {
      id: "m5",
      title: "Plastering, windows & doors",
      stage: "Stage 5 of 6",
      amount: 7_000_000,
      status: "locked",
    },
    {
      id: "m6",
      title: "Finishing & handover",
      stage: "Stage 6 of 6",
      amount: 6_000_000,
      status: "locked",
    },
  ] as Milestone[],
};

export const auditSeed = [
  { when: "28 Jul · 09:12", who: "Eng. Bola Ade", what: "Uploaded geo-tagged proof for Block-work to lintel level.", kind: "proof" },
  { when: "27 Jul · 18:40", who: "Kingsley Eze", what: "Marked Block-work milestone ready for review.", kind: "note" },
  { when: "09 Jun · 16:22", who: "Folake Adeyemi", what: "Approved & released ₦7,400,000 for Foundation & German floor.", kind: "release" },
  { when: "09 Jun · 16:05", who: "Eng. Bola Ade", what: "Independent inspection passed for Foundation & German floor.", kind: "proof" },
  { when: "12 May · 10:31", who: "Folake Adeyemi", what: "Approved & released ₦3,200,000 for Site clearing & setting out.", kind: "release" },
] as const;

export const nav = [
  { href: "#problem", label: "The gap" },
  { href: "#how", label: "How it works" },
  { href: "#not-houses", label: "Not just houses" },
  { href: "#market", label: "Market" },
  { href: "#faq", label: "FAQ" },
];
