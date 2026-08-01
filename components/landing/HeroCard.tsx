"use client";

import { useEffect, useState } from "react";
import { Scene } from "@/components/ui/Scene";
import { ICheckCircle, IStar, IPin, ILock } from "@/components/ui/icons";
import { nairaCompact } from "@/lib/format";

// The hero's "money shot": a live preview of a Project Trust Room.
// It shows what Banlolé actually sells — not a listing, but proof.
export function HeroCard() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 180);
    return () => clearTimeout(t);
  }, []);

  const total = 42;
  const released = 10.6;
  const review = 9.8;
  const relPct = (released / total) * 100;
  const revPct = (review / total) * 100;

  return (
    <div className="relative">
      {/* floating proof badge */}
      <div
        className="absolute -left-3 sm:-left-6 top-16 z-20 floaty card !bg-ink-2 !border-line-ink px-3 py-2.5 flex items-center gap-2.5"
        style={{ boxShadow: "var(--shadow-lg)" }}
      >
        <span className="grid place-items-center w-8 h-8 rounded-full bg-emerald-soft text-emerald-deep">
          <ICheckCircle width={18} height={18} />
        </span>
        <div className="leading-tight">
          <p className="text-[12.5px] font-semibold text-on-ink">Proof verified</p>
          <p className="text-[11px] text-on-ink-muted mono">7.4180°N · geo-tagged</p>
        </div>
      </div>

      {/* main trust card */}
      <div
        className="card overflow-hidden"
        style={{ boxShadow: "var(--shadow-lg)", borderColor: "var(--line-strong)" }}
      >
        {/* header */}
        <div className="p-5 pb-4 border-b border-line">
          <div className="flex items-center justify-between">
            <span className="chip !py-1 !px-2.5 text-[11.5px] mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-bright" /> LIVE PROJECT
            </span>
            <span className="chip !py-1 !px-2.5 text-[11.5px]">
              <IPin width={12} height={12} className="text-gold" /> London → Ibadan
            </span>
          </div>
          <h3 className="mt-3 text-[20px] leading-tight">3-Bedroom Bungalow</h3>
          <p className="text-[13px] text-muted">Akobo, Ibadan · Oyo State</p>
        </div>

        {/* agent */}
        <div className="px-5 py-3.5 flex items-center gap-3 border-b border-line bg-paper-3/40">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-emerald text-white text-[13px] font-semibold">
            KE
          </span>
          <div className="flex-1 leading-tight">
            <p className="text-[14px] font-semibold flex items-center gap-1.5">
              Kingsley Eze
              <ICheckCircle width={15} height={15} className="text-emerald" />
            </p>
            <p className="text-[12px] text-muted">Verified site agent</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-semibold flex items-center gap-1 justify-end">
              <IStar width={13} height={13} className="text-gold-bright" /> 4.9
            </p>
            <p className="text-[11px] text-muted">23 builds</p>
          </div>
        </div>

        {/* escrow meter */}
        <div className="px-5 pt-4 pb-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[12px] uppercase tracking-[0.12em] mono text-muted">In escrow</span>
            <span className="text-[19px] font-semibold mono">{nairaCompact(total * 1_000_000)}</span>
          </div>
          <div className="mt-2.5 h-3 rounded-full overflow-hidden bg-paper-3 flex">
            <div
              className="h-full bg-emerald transition-all duration-1000 ease-out"
              style={{ width: mounted ? `${relPct}%` : "0%" }}
            />
            <div
              className="h-full bg-gold-bright transition-all duration-1000 ease-out delay-200"
              style={{ width: mounted ? `${revPct}%` : "0%" }}
            />
          </div>
          <div className="mt-2.5 flex items-center gap-4 text-[11.5px]">
            <span className="flex items-center gap-1.5 text-fg-soft">
              <span className="w-2 h-2 rounded-full bg-emerald" /> {nairaCompact(released * 1e6)} released
            </span>
            <span className="flex items-center gap-1.5 text-fg-soft">
              <span className="w-2 h-2 rounded-full bg-gold-bright" /> {nairaCompact(review * 1e6)} in review
            </span>
            <span className="flex items-center gap-1.5 text-muted">
              <ILock width={11} height={11} /> {nairaCompact((total - released - review) * 1e6)} locked
            </span>
          </div>
        </div>

        {/* milestone in review */}
        <div className="p-4">
          <div className="rounded-2xl border border-line overflow-hidden bg-paper-2">
            <div className="flex">
              <div className="w-[92px] shrink-0">
                <Scene kind="blocks" className="w-full h-full" />
              </div>
              <div className="flex-1 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] mono text-gold">STAGE 3 · IN REVIEW</span>
                  <span className="text-[13px] font-semibold mono">₦9.8M</span>
                </div>
                <p className="text-[13.5px] font-semibold mt-0.5">Block-work to lintel</p>
                <div className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] text-emerald-deep bg-emerald-soft rounded-full px-2 py-0.5">
                  <ICheckCircle width={12} height={12} /> Inspection passed · awaiting release
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
