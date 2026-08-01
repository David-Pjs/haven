"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Scene } from "@/components/ui/Scene";
import { Wordmark } from "@/components/ui/Logo";
import {
  ICheckCircle,
  ILock,
  IStar,
  IPin,
  ICheck,
  IArrow,
  ICamera,
  IReceipt,
  IShield,
} from "@/components/ui/icons";
import { naira, nairaCompact } from "@/lib/format";
import { demoProject, auditSeed, type Milestone, type MilestoneStatus } from "@/lib/data";

type AuditItem = { when: string; who: string; what: string; kind: string };

// Proof generated when a locked milestone advances into review.
const reviewProof: Record<string, NonNullable<Milestone["proof"]>> = {
  m4: {
    inspector: "Eng. Bola Ade (independent)",
    gps: "7.4180° N, 3.9471° E",
    when: "22 Aug 2026 · 11:40",
    caption: "Roof trusses set, long-span sheets fixed and fascia installed. Structure is watertight.",
    scene: "roof",
  },
  m5: {
    inspector: "Banlolé field inspector",
    gps: "7.4179° N, 3.9470° E",
    when: "18 Sep 2026 · 14:08",
    caption: "Internal & external plastering complete; windows and doors hung and sealed.",
    scene: "finish",
  },
  m6: {
    inspector: "Eng. Bola Ade (independent)",
    gps: "7.4179° N, 3.9470° E",
    when: "20 Oct 2026 · 10:15",
    caption: "Painting, fittings and final clean complete. Property ready for handover.",
    scene: "finish",
  },
};

const sceneFor: Record<string, "foundation" | "blocks" | "roof" | "finish"> = {
  m1: "foundation",
  m2: "foundation",
  m3: "blocks",
  m4: "roof",
  m5: "finish",
  m6: "finish",
};

export function TrustRoom() {
  const [milestones, setMilestones] = useState<Milestone[]>(() =>
    demoProject.milestones.map((m) => ({ ...m }))
  );
  const [audit, setAudit] = useState<AuditItem[]>(() => auditSeed.map((a) => ({ ...a })));
  const [releasing, setReleasing] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [openProof, setOpenProof] = useState<string | null>("m3");

  const totals = useMemo(() => {
    const released = milestones.filter((m) => m.status === "released").reduce((s, m) => s + m.amount, 0);
    const review = milestones.filter((m) => m.status === "in_review").reduce((s, m) => s + m.amount, 0);
    const locked = milestones.filter((m) => m.status === "locked").reduce((s, m) => s + m.amount, 0);
    return { released, review, locked, budget: demoProject.budget };
  }, [milestones]);

  const activeReview = milestones.find((m) => m.status === "in_review");
  const allDone = milestones.every((m) => m.status === "released");

  function release(id: string) {
    if (releasing) return;
    setReleasing(id);
    const idx = milestones.findIndex((m) => m.id === id);
    const current = milestones[idx];

    setTimeout(() => {
      setMilestones((prev) => {
        const next = prev.map((m) => ({ ...m }));
        next[idx].status = "released";
        // advance the next locked milestone into review
        const nIdx = next.findIndex((m) => m.status === "locked");
        if (nIdx !== -1) {
          next[nIdx].status = "in_review";
          next[nIdx].proof = reviewProof[next[nIdx].id];
        }
        return next;
      });

      const nextMs = milestones[idx + 1];
      setAudit((prev) => {
        const add: AuditItem[] = [
          {
            when: "now",
            who: demoProject.sender.name,
            what: `Approved & released ${naira(current.amount)} for ${current.title}.`,
            kind: "release",
          },
        ];
        if (nextMs) {
          add.unshift({
            when: "now",
            who: reviewProof[nextMs.id]?.inspector ?? "Banlolé inspector",
            what: `Uploaded geo-tagged proof for ${nextMs.title}.`,
            kind: "proof",
          });
        }
        return [...add, ...prev];
      });

      setOpenProof(nextMs ? nextMs.id : null);
      setReleasing(null);
      setToast(
        nextMs
          ? `${nairaCompact(current.amount)} released. ${nextMs.title} is now in review.`
          : `${nairaCompact(current.amount)} released — build complete. 🎉`
      );
      setTimeout(() => setToast(null), 4200);
    }, 1150);
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* app bar */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="container-page h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="Banlolé home">
              <Wordmark size={30} />
            </Link>
            <span className="hidden sm:inline-flex chip !py-1 !px-2.5 text-[11.5px] mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-bright" /> INTERACTIVE DEMO
            </span>
          </div>
          <Link href="/" className="btn btn-ghost !py-2 !px-4 text-[13.5px]">
            ← Back to site
          </Link>
        </div>
      </header>

      <div className="container-page py-8 md:py-10">
        {/* project header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="chip !py-1 !px-2.5 text-[12px]">
                <IPin width={13} height={13} className="text-gold" /> {demoProject.corridor}
              </span>
              <span className="badge-verified">
                <IShield width={13} height={13} /> Escrow secured
              </span>
            </div>
            <h1 className="text-[clamp(1.8rem,4vw,2.6rem)] leading-none">{demoProject.title}</h1>
            <p className="mt-2 text-[15px] text-muted">{demoProject.location}</p>
          </div>

          {/* parties */}
          <div className="flex items-center gap-3">
            <Party initials={demoProject.sender.initials} name={demoProject.sender.name} role={demoProject.sender.role} />
            <IArrow width={20} height={20} className="text-muted shrink-0" />
            <Party
              initials={demoProject.agent.initials}
              name={demoProject.agent.name}
              role={demoProject.agent.role}
              verified
            />
          </div>
        </div>

        <div className="mt-8 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-start">
          {/* LEFT: escrow + milestones */}
          <div className="space-y-6">
            {/* escrow summary */}
            <section className="card p-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.12em] mono text-muted">Total in escrow</p>
                  <p className="mt-1 text-[38px] leading-none font-semibold mono">
                    {naira(totals.budget)}
                  </p>
                </div>
                <div className="flex gap-6">
                  <Figure label="Released" value={totals.released} tone="emerald" />
                  <Figure label="In review" value={totals.review} tone="gold" />
                  <Figure label="Locked" value={totals.locked} tone="muted" />
                </div>
              </div>

              {/* meter */}
              <div className="mt-5 h-3.5 rounded-full overflow-hidden bg-paper-3 flex">
                <Seg pct={(totals.released / totals.budget) * 100} color="var(--emerald)" />
                <Seg pct={(totals.review / totals.budget) * 100} color="var(--gold-bright)" />
                <Seg pct={(totals.locked / totals.budget) * 100} color="var(--line-strong)" />
              </div>
              <p className="mt-3 text-[13px] text-muted flex items-center gap-2">
                <ILock width={13} height={13} /> No milestone releases without geo-tagged proof and
                your approval.
              </p>
            </section>

            {/* milestones */}
            <section className="card overflow-hidden">
              <div className="px-6 py-4 border-b border-line flex items-center justify-between">
                <h2 className="text-[18px]">Milestones</h2>
                <span className="text-[12.5px] mono text-muted">
                  {milestones.filter((m) => m.status === "released").length}/{milestones.length} released
                </span>
              </div>
              <ol>
                {milestones.map((m, i) => (
                  <MilestoneRow
                    key={m.id}
                    m={m}
                    index={i}
                    last={i === milestones.length - 1}
                    releasing={releasing === m.id}
                    open={openProof === m.id}
                    onToggle={() => setOpenProof(openProof === m.id ? null : m.id)}
                    onRelease={() => release(m.id)}
                    disabled={!!releasing}
                  />
                ))}
              </ol>
              {allDone && (
                <div className="px-6 py-5 bg-emerald-soft border-t border-line flex items-center gap-3">
                  <ICheckCircle width={22} height={22} className="text-emerald-deep" />
                  <p className="text-[14.5px] text-emerald-deep font-medium">
                    Every milestone delivered, proven and released. This build is now a case study —
                    on-time, on-record.
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* RIGHT: agent + audit */}
          <div className="space-y-6 lg:sticky lg:top-24">
            {/* verified agent */}
            <section className="card p-6">
              <p className="text-[12px] uppercase tracking-[0.12em] mono text-muted mb-4">
                Who&apos;s on the ground
              </p>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center w-12 h-12 rounded-full bg-emerald text-white text-[16px] font-semibold">
                  {demoProject.agent.initials}
                </span>
                <div>
                  <p className="text-[16px] font-semibold flex items-center gap-1.5">
                    {demoProject.agent.name}
                    <ICheckCircle width={16} height={16} className="text-emerald" />
                  </p>
                  <p className="text-[13px] text-muted">Verified site agent · Ibadan</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-[15px] font-semibold flex items-center gap-1 justify-end mono">
                    <IStar width={14} height={14} className="text-gold-bright" /> {demoProject.agent.rating}
                  </p>
                  <p className="text-[11.5px] text-muted">{demoProject.agent.projects} builds</p>
                </div>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-2.5">
                {demoProject.agent.checks.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-[13px] text-fg-soft">
                    <ICheck width={14} height={14} className="text-emerald shrink-0" /> {c}
                  </li>
                ))}
              </ul>
            </section>

            {/* audit log */}
            <section className="card overflow-hidden">
              <div className="px-6 py-4 border-b border-line flex items-center gap-2">
                <IReceipt width={17} height={17} className="text-gold" />
                <h2 className="text-[16px]">Tamper-proof record</h2>
              </div>
              <ol className="max-h-[360px] overflow-auto">
                {audit.map((a, i) => (
                  <li
                    key={i}
                    className={`px-6 py-3.5 border-b border-line last:border-0 flex gap-3 ${
                      a.when === "now" ? "bg-emerald-soft/50 countpop" : ""
                    }`}
                  >
                    <AuditDot kind={a.kind} />
                    <div className="min-w-0">
                      <p className="text-[13.5px] text-fg leading-snug">{a.what}</p>
                      <p className="text-[11.5px] text-muted mono mt-0.5">
                        {a.who} · {a.when === "now" ? "just now" : a.when}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>

      {/* toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 countpop">
          <div className="flex items-center gap-3 rounded-full bg-ink text-on-ink px-5 py-3.5 shadow-[var(--shadow-lg)] border border-line-ink">
            <ICheckCircle width={20} height={20} className="text-emerald-bright shrink-0" />
            <span className="text-[14px] font-medium">{toast}</span>
          </div>
        </div>
      )}

      {/* helper note */}
      {activeReview && !releasing && (
        <div className="fixed bottom-6 right-6 z-40 hidden xl:block max-w-[230px]">
          <div className="card !bg-ink-2 !border-line-ink p-3.5 text-on-ink">
            <p className="text-[12.5px] leading-snug text-on-ink-muted">
              👆 Try it: approve <span className="text-on-ink font-medium">{activeReview.title}</span> to
              watch funds release and the record update.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function Party({
  initials,
  name,
  role,
  verified,
}: {
  initials: string;
  name: string;
  role: string;
  verified?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid place-items-center w-10 h-10 rounded-full text-[13px] font-semibold ${
          verified ? "bg-emerald text-white" : "bg-ink text-on-ink"
        }`}
      >
        {initials}
      </span>
      <div className="leading-tight">
        <p className="text-[13.5px] font-semibold flex items-center gap-1">
          {name}
          {verified && <ICheckCircle width={13} height={13} className="text-emerald" />}
        </p>
        <p className="text-[11.5px] text-muted">{role}</p>
      </div>
    </div>
  );
}

function Figure({ label, value, tone }: { label: string; value: number; tone: "emerald" | "gold" | "muted" }) {
  const color = tone === "emerald" ? "text-emerald-deep" : tone === "gold" ? "text-gold" : "text-muted";
  return (
    <div className="text-right">
      <p className="text-[11px] uppercase tracking-[0.1em] mono text-muted">{label}</p>
      <p key={value} className={`text-[17px] font-semibold mono ${color} countpop`}>{nairaCompact(value)}</p>
    </div>
  );
}

function Seg({ pct, color }: { pct: number; color: string }) {
  return (
    <div
      className="h-full transition-all duration-700 ease-out"
      style={{ width: `${pct}%`, background: color }}
    />
  );
}

function AuditDot({ kind }: { kind: string }) {
  const map: Record<string, { c: string; el: React.ReactNode }> = {
    release: { c: "bg-emerald-soft text-emerald-deep", el: <ICheck width={13} height={13} /> },
    proof: { c: "bg-gold-soft text-gold", el: <ICamera width={13} height={13} /> },
    note: { c: "bg-paper-3 text-muted", el: <IReceipt width={13} height={13} /> },
  };
  const it = map[kind] ?? map.note;
  return <span className={`grid place-items-center w-7 h-7 rounded-full shrink-0 ${it.c}`}>{it.el}</span>;
}

function statusMeta(status: MilestoneStatus) {
  switch (status) {
    case "released":
      return { label: "Released", cls: "text-emerald-deep bg-emerald-soft", icon: <ICheckCircle width={13} height={13} /> };
    case "in_review":
      return { label: "In review", cls: "text-gold bg-gold-soft", icon: <ICamera width={13} height={13} /> };
    default:
      return { label: "Locked", cls: "text-muted bg-paper-3", icon: <ILock width={12} height={12} /> };
  }
}

function MilestoneRow({
  m,
  index,
  last,
  releasing,
  open,
  onToggle,
  onRelease,
  disabled,
}: {
  m: Milestone;
  index: number;
  last: boolean;
  releasing: boolean;
  open: boolean;
  onToggle: () => void;
  onRelease: () => void;
  disabled: boolean;
}) {
  const meta = statusMeta(m.status);
  const hasProof = !!m.proof;
  const scene = m.proof?.scene ?? sceneFor[m.id] ?? "foundation";

  return (
    <li className={`${!last ? "border-b border-line" : ""}`}>
      <div className="px-6 py-4 flex items-center gap-4">
        {/* index / status node */}
        <span
          className={`grid place-items-center w-9 h-9 rounded-full shrink-0 ${
            m.status === "released"
              ? "bg-emerald text-white"
              : m.status === "in_review"
              ? "bg-gold-bright text-[#2a1e07]"
              : "bg-paper-3 text-muted"
          }`}
        >
          {m.status === "released" ? (
            <ICheck width={16} height={16} />
          ) : m.status === "locked" ? (
            <ILock width={14} height={14} />
          ) : (
            <span className="text-[13px] font-semibold mono">{index + 1}</span>
          )}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-[15.5px] font-semibold">{m.title}</p>
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${meta.cls}`}>
              {meta.icon} {meta.label}
            </span>
          </div>
          <p className="text-[12.5px] text-muted mt-0.5">{m.stage}</p>
        </div>

        <div className="text-right shrink-0">
          <p className="text-[15px] font-semibold mono">{nairaCompact(m.amount)}</p>
          {hasProof && (
            <button onClick={onToggle} className="text-[12px] text-emerald hover:underline mt-0.5">
              {open ? "Hide proof" : "View proof"}
            </button>
          )}
        </div>
      </div>

      {/* proof panel */}
      <div className="grid transition-all duration-300 ease-out" style={{ gridTemplateRows: open && hasProof ? "1fr" : "0fr" }}>
        <div className="overflow-hidden">
          {m.proof && (
            <div className="px-6 pb-5">
              <div className="rounded-2xl border border-line overflow-hidden bg-paper-2">
                <div className="grid sm:grid-cols-[220px_1fr]">
                  <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[150px]">
                    <Scene kind={scene} className="absolute inset-0 w-full h-full" />
                    <span className="absolute bottom-2 left-2 chip !py-0.5 !px-2 text-[10.5px] mono !bg-ink/80 !text-on-ink !border-line-ink">
                      <IPin width={10} height={10} /> {m.proof.gps}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-[13.5px] text-fg leading-relaxed">{m.proof.caption}</p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-muted mono">
                      <span className="flex items-center gap-1">
                        <ICheckCircle width={12} height={12} className="text-emerald" /> {m.proof.inspector}
                      </span>
                      <span>{m.proof.when}</span>
                    </div>

                    {m.status === "in_review" && (
                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <button
                          onClick={onRelease}
                          disabled={disabled}
                          className="btn btn-primary !py-2.5 !px-4 text-[13.5px] disabled:opacity-70"
                        >
                          {releasing ? (
                            <>
                              <Spinner /> Releasing…
                            </>
                          ) : (
                            <>
                              <ICheck width={15} height={15} /> Approve &amp; release {nairaCompact(m.amount)}
                            </>
                          )}
                        </button>
                        <button className="btn btn-ghost !py-2.5 !px-4 text-[13.5px]" disabled={disabled}>
                          Hold &amp; flag
                        </button>
                      </div>
                    )}
                    {m.status === "released" && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] text-emerald-deep bg-emerald-soft rounded-full px-2.5 py-1">
                        <ICheckCircle width={13} height={13} /> Funds released to milestone
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

function Spinner() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" className="animate-spin" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
