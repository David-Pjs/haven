import { SectionHead } from "./parts";
import { Reveal } from "@/components/ui/Reveal";
import { failures, steps } from "@/lib/data";
import { IQuote, IArrow } from "@/components/ui/icons";

export function TrustBar() {
  const channels = [
    "WhatsApp diaspora groups",
    "Hometown associations",
    "Church & mosque networks",
    "Remittance partners",
    "Facebook communities",
  ];
  return (
    <section className="border-b border-line bg-paper">
      <div className="container-page py-7">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
          <p className="text-[12.5px] uppercase tracking-[0.14em] mono text-muted shrink-0">
            Built for where the diaspora already gathers
          </p>
          <div className="flex-1 flex flex-wrap items-center gap-x-6 gap-y-2">
            {channels.map((c) => (
              <span key={c} className="text-[14px] text-fg-soft font-medium">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Problem() {
  return (
    <section id="problem" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHead
          eyebrow="The problem"
          title={
            <>
              Africans abroad don&apos;t lack the money.
              <br className="hidden md:block" /> They lack a way to{" "}
              <span className="underline-gold">trust it from a distance.</span>
            </>
          }
          lead="Wherever verification is absent, funds get diverted, projects stall, and the sender can't tell a genuine delay from a quiet theft. It shows up the same four ways every time."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {failures.map((f, i) => (
            <Reveal key={f.key} delay={i * 70}>
              <article className="card p-6 h-full hover:shadow-[var(--shadow-md)] transition-shadow duration-300 group">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] mono tracking-[0.12em] uppercase text-rose">
                    {f.label}
                  </span>
                  <span className="text-[13px] mono text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-3 text-[20px] leading-snug">{f.title}</h3>
                <p className="mt-2.5 text-[15px] text-fg-soft leading-relaxed">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* pull quote / stakes */}
        <Reveal delay={120}>
          <div className="mt-6 rounded-[var(--radius)] border border-line-strong bg-paper-3/50 p-7 md:p-9 flex flex-col md:flex-row gap-6 md:items-center">
            <IQuote width={40} height={40} className="text-gold shrink-0" />
            <p className="text-[19px] md:text-[22px] leading-snug font-display text-balance">
              Burned once — or knowing someone who was — senders simply stop. That&apos;s capital that
              never reaches the ground, even when the will and the means are there.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className="ink-section relative overflow-hidden py-20 md:py-28">
      <div className="dotgrid absolute inset-0 text-white" aria-hidden />
      <div className="container-page relative">
        <SectionHead
          onInk
          eyebrow="The mechanism"
          title={
            <>
              One mechanism.{" "}
              <span className="italic" style={{ color: "var(--gold-bright)" }}>
                Four moves.
              </span>
            </>
          }
          lead="Escrow is not the product — it's the mechanism. The product is your confidence that money sent from thousands of miles away does exactly what it was sent to do."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="relative h-full rounded-[var(--radius)] border border-line-ink bg-ink-2/70 p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] mono text-gold-bright">{s.n}</span>
                  {i < steps.length - 1 && (
                    <IArrow width={18} height={18} className="text-on-ink-muted/50 hidden lg:block" />
                  )}
                </div>
                <p className="mt-4 text-[12.5px] uppercase tracking-[0.14em] mono text-emerald-bright">
                  {s.kicker}
                </p>
                <h3 className="mt-1.5 text-[19px] text-on-ink leading-snug">{s.title}</h3>
                <p className="mt-2.5 text-[14.5px] text-on-ink-muted leading-relaxed">{s.body}</p>
                <div className="mt-4 pt-4 border-t border-line-ink">
                  <span className="text-[11.5px] mono text-on-ink-muted">
                    SOLVES · <span className="text-on-ink">{s.solves}</span>
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
