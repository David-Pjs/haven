import { SectionHead } from "./parts";
import { Reveal } from "@/components/ui/Reveal";
import { features, assetTypes } from "@/lib/data";
import { iconMap } from "@/components/ui/icons";

export function Features() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <SectionHead
          eyebrow="What we shipped"
          title={
            <>
              Everything a build needs,
              <br className="hidden md:block" /> in one trusted room.
            </>
          }
          lead="Each feature closes a specific failure — not a pile of tools, but a chain where trust can't slip through a gap."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = iconMap[f.icon as keyof typeof iconMap];
            return (
              <Reveal key={f.title} delay={(i % 3) * 80}>
                <article className="card p-6 h-full group hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] transition-all duration-300">
                  <div className="flex items-start justify-between">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-emerald-soft text-emerald-deep">
                      <Icon width={22} height={22} />
                    </span>
                    <span className="text-[11px] mono text-muted mt-1 text-right leading-tight">
                      {f.solves}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18.5px] leading-snug">{f.title}</h3>
                  <p className="mt-2 text-[14.5px] text-fg-soft leading-relaxed">{f.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AssetTypes() {
  return (
    <section id="not-houses" className="py-20 md:py-28 bg-paper-3/40 border-y border-line">
      <div className="container-page">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              eyebrow="The thesis"
              title={
                <>
                  This isn&apos;t a house-building app.
                  <br />
                  It&apos;s <span className="underline-gold">trust infrastructure.</span>
                </>
              }
              lead="Property is simply where diaspora capital is largest and most exposed — so we start there. But verified people, milestone-locked funds and independent proof work for anything built from a distance."
            />
            <Reveal delay={160}>
              <p className="mt-6 text-[15px] text-muted leading-relaxed max-w-md">
                Narrow enough to earn trust fast. Broad enough to grow well beyond one asset class.
                That combination is the opening no competitor holds today.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {assetTypes.map((a, i) => {
              const Icon = iconMap[a.icon as keyof typeof iconMap];
              return (
                <Reveal key={a.label} delay={(i % 2) * 90}>
                  <article className="card p-5 h-full flex gap-4 items-start">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-ink text-gold-bright shrink-0">
                      <Icon width={22} height={22} />
                    </span>
                    <div>
                      <h3 className="text-[16.5px] leading-tight font-display">{a.label}</h3>
                      <p className="mt-1 text-[13.5px] text-fg-soft leading-snug">{a.note}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
