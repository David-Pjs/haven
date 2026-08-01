import { SectionHead } from "./parts";
import { Reveal } from "@/components/ui/Reveal";
import { competitors, gtm, metrics, surveySignals } from "@/lib/data";
import { ICheck, IClose, ICheckCircle } from "@/components/ui/icons";

// Positioning coordinates: x = managed(left) → self-serve(right), y = single(bottom) → multi(top)
const map = [
  { name: "Banlolé", x: 82, y: 20, us: true },
  { name: "Escrow Africa", x: 73, y: 36 },
  { name: "DiasporaBuild", x: 65, y: 70 },
  { name: "Propera", x: 57, y: 60 },
  { name: "House of Diaspora", x: 24, y: 74 },
];

export function Market() {
  return (
    <section id="market" className="ink-section relative overflow-hidden py-20 md:py-28">
      <div className="dotgrid absolute inset-0 text-white" aria-hidden />
      <div className="container-page relative">
        <SectionHead
          onInk
          eyebrow="Market & whitespace"
          title={
            <>
              A real category —{" "}
              <span className="italic" style={{ color: "var(--gold-bright)" }}>
                with an obvious gap.
              </span>
            </>
          }
          lead="Several live players validate the category, each solving one piece. None is a self-serve, multi-asset diaspora trust layer. That corner is empty — and it's where we sit."
        />

        <div className="mt-14 grid lg:grid-cols-[1fr_1fr] gap-8 items-stretch">
          {/* positioning map */}
          <Reveal>
            <div className="rounded-[var(--radius)] border border-line-ink bg-ink-2/60 p-6 h-full">
              <p className="text-[12px] mono uppercase tracking-[0.14em] text-on-ink-muted mb-4">
                Positioning
              </p>
              <div className="relative aspect-square w-full rounded-xl border border-line-ink bg-[color-mix(in_srgb,var(--ink)_60%,black)]">
                {/* winning quadrant highlight */}
                <div
                  className="absolute rounded-tr-xl"
                  style={{
                    left: "50%",
                    top: 0,
                    right: 0,
                    bottom: "50%",
                    background: "linear-gradient(135deg, rgba(23,185,129,0.18), transparent 70%)",
                    borderLeft: "1px dashed var(--line-ink)",
                    borderBottom: "1px dashed var(--line-ink)",
                  }}
                />
                {/* axes labels */}
                <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[10.5px] mono text-on-ink-muted">
                  MULTI-ASSET
                </span>
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10.5px] mono text-on-ink-muted">
                  SINGLE ASSET
                </span>
                <span className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[10.5px] mono text-on-ink-muted">
                  MANAGED
                </span>
                <span className="absolute right-2 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[10.5px] mono text-on-ink-muted">
                  SELF-SERVE
                </span>

                {map.map((m) => (
                  <div
                    key={m.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
                    style={{ left: `${m.x}%`, top: `${m.y}%` }}
                  >
                    <span
                      className={`rounded-full ${m.us ? "w-4 h-4 bg-emerald-bright pulsering" : "w-2.5 h-2.5 bg-on-ink-muted"}`}
                    />
                    <span
                      className={`text-[11px] whitespace-nowrap ${
                        m.us ? "text-emerald-bright font-semibold" : "text-on-ink-muted"
                      }`}
                    >
                      {m.name}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[13px] text-on-ink-muted leading-relaxed">
                Top-right is self-serve <em>and</em> multi-asset — the only quadrant tailored to
                diaspora build workflows. It&apos;s ours to take.
              </p>
            </div>
          </Reveal>

          {/* competitor table */}
          <Reveal delay={120}>
            <div className="rounded-[var(--radius)] border border-line-ink bg-ink-2/60 overflow-hidden h-full">
              <div className="grid grid-cols-[1fr_auto_auto] gap-2 px-5 py-3 border-b border-line-ink text-[11px] mono uppercase tracking-[0.12em] text-on-ink-muted">
                <span>Player</span>
                <span className="text-center w-16">Self-serve</span>
                <span className="text-center w-16">Multi-asset</span>
              </div>
              <ul>
                {competitors.map((c) => (
                  <li
                    key={c.name}
                    className={`px-5 py-4 border-b border-line-ink last:border-0 ${
                      "us" in c && c.us ? "bg-emerald-deep/40" : ""
                    }`}
                  >
                    <div className="grid grid-cols-[1fr_auto_auto] gap-2 items-center">
                      <span
                        className={`text-[15px] font-semibold ${
                          "us" in c && c.us ? "text-emerald-bright" : "text-on-ink"
                        }`}
                      >
                        {c.name}
                      </span>
                      <span className="w-16 grid place-items-center">
                        <YesNo yes={c.selfServe} />
                      </span>
                      <span className="w-16 grid place-items-center">
                        <YesNo yes={c.multiAsset} />
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-on-ink-muted leading-snug max-w-md">
                      {"us" in c && c.us ? c.gap : c.gap}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function YesNo({ yes }: { yes: boolean }) {
  return yes ? (
    <ICheckCircle width={19} height={19} className="text-emerald-bright" />
  ) : (
    <IClose width={16} height={16} className="text-on-ink-muted/50" />
  );
}

export function GTM() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <SectionHead
          eyebrow="Go-to-market"
          title={
            <>
              Earn trust in one corridor.
              <br className="hidden md:block" /> Then let it compound.
            </>
          }
          lead="Depth before breadth. We control quality in a single corridor and build type first, and turn every delivered milestone into the proof that wins the next customer."
        />

        <ol className="mt-14 grid gap-4 md:grid-cols-5">
          {gtm.map((g, i) => (
            <Reveal key={g.phase} delay={i * 80} as="li">
              <div className="card p-5 h-full relative">
                <span className="text-[13px] mono text-emerald font-semibold">0{i + 1}</span>
                <div className="mt-3 mb-2 h-px bg-line" />
                <p className="text-[11.5px] uppercase tracking-[0.12em] mono text-gold">{g.phase}</p>
                <h3 className="mt-1.5 text-[16.5px] leading-snug font-display">{g.title}</h3>
                <p className="mt-2 text-[13.5px] text-fg-soft leading-relaxed">{g.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Impact() {
  return (
    <section className="py-20 md:py-28 bg-paper-3/40 border-y border-line">
      <div className="container-page">
        <SectionHead
          eyebrow="Impact & value"
          title={
            <>
              Capital that reaches the ground —{" "}
              <span className="underline-gold">and stays honest.</span>
            </>
          }
          lead="Success isn't vanity metrics. It's diaspora money that builds what it was meant to, on time, with a record everyone trusts."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 70}>
              <div className="card p-6 h-full">
                <p className="text-[34px] leading-none font-semibold mono text-emerald-deep">
                  {m.value}
                </p>
                <p className="mt-3 text-[14px] text-fg-soft leading-snug">{m.label}</p>
                <p className="mt-3 text-[11.5px] mono text-muted">{m.foot}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {surveySignals.map((s, i) => (
            <Reveal key={s.tag} delay={i * 80}>
              <div className="rounded-[var(--radius)] border border-line-strong bg-ink text-on-ink p-6 h-full">
                <span className="text-[11px] mono uppercase tracking-[0.12em] text-gold-bright">
                  {s.tag}
                </span>
                <p className="mt-3 text-[22px] font-display text-on-ink leading-tight">{s.stat}</p>
                <p className="mt-2 text-[14px] text-on-ink-muted leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-[12.5px] text-muted mono flex items-center gap-2">
          <ICheck width={13} height={13} /> Survey figures illustrative — diaspora research ongoing.
        </p>
      </div>
    </section>
  );
}
