"use client";

import { useState } from "react";
import Link from "next/link";
import { SectionHead } from "./parts";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials, faqs, brand } from "@/lib/data";
import { IQuote, ICheckCircle, IArrowUpRight, IPlay } from "@/components/ui/icons";

export function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <SectionHead
          eyebrow="In their own words"
          title={
            <>
              The people the trust gap
              <br className="hidden md:block" /> was quietly costing.
            </>
          }
          lead="Composite voices drawn from the diaspora our research speaks to — sender, family, and the builders who want to be trusted."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="card p-6 h-full flex flex-col">
                <IQuote width={30} height={30} className="text-gold" />
                <blockquote className="mt-4 text-[16px] leading-relaxed text-fg flex-1 text-pretty">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-line">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-emerald text-white text-[13px] font-semibold">
                    {t.initials}
                  </span>
                  <div className="leading-tight">
                    <p className="text-[14.5px] font-semibold">{t.name}</p>
                    <p className="text-[12.5px] text-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 md:py-28 bg-paper-3/40 border-y border-line">
      <div className="container-page">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12">
          <div className="lg:sticky lg:top-28 self-start">
            <SectionHead
              eyebrow="Questions of trust"
              title="The obvious objections, answered."
              lead="Trust is the product, so we start from the hard questions — not around them."
            />
          </div>

          <div className="divide-y divide-line-strong border-t border-line-strong">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[17px] md:text-[18px] font-display leading-snug pr-2">
                      {f.q}
                    </span>
                    <span
                      className={`shrink-0 grid place-items-center w-8 h-8 rounded-full border transition-all ${
                        isOpen
                          ? "bg-emerald text-white border-emerald rotate-45"
                          : "border-line-strong text-fg-soft group-hover:border-fg"
                      }`}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-12 text-[15.5px] text-fg-soft leading-relaxed text-pretty">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section id="waitlist" className="ink-section relative overflow-hidden py-20 md:py-28">
      <div className="dotgrid absolute inset-0 text-white" aria-hidden />
      <div
        className="absolute -bottom-40 -left-40 w-[560px] h-[560px] rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(184,137,59,0.5), transparent 60%)" }}
        aria-hidden
      />
      <div className="container-page relative max-w-3xl text-center mx-auto">
        <Reveal>
          <span className="eyebrow on-ink justify-center w-full">Get early access</span>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3.4rem)] leading-[1.02] text-on-ink text-balance">
            Fund your first milestone
            <br /> with <span className="italic" style={{ color: "var(--gold-bright)" }}>confidence.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 text-[17px] text-on-ink-muted max-w-xl mx-auto text-pretty">
            Join the London → Ibadan beachhead cohort. We&apos;re hand-vetting the first builders and
            onboarding a small group of senders — {brand.fee} flat, no release without proof.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSent(true);
            }}
            className="mt-9 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            {sent ? (
              <div className="w-full flex items-center justify-center gap-2.5 rounded-full bg-emerald-deep border border-emerald px-6 py-4 text-on-ink">
                <ICheckCircle width={20} height={20} className="text-emerald-bright" />
                <span className="font-medium">You&apos;re on the list — we&apos;ll be in touch.</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 rounded-full bg-white/5 border border-line-ink px-5 py-4 text-on-ink placeholder:text-on-ink-muted/60 outline-none focus:border-emerald-bright transition-colors"
                />
                <button type="submit" className="btn btn-gold text-[15px]">
                  Request access <IArrowUpRight width={17} height={17} />
                </button>
              </>
            )}
          </form>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-8">
            <Link href="/demo" className="inline-flex items-center gap-2 text-[15px] text-on-ink hover:text-gold-bright transition-colors">
              <IPlay width={14} height={14} /> Or walk through the live product demo first
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
