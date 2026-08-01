import Link from "next/link";
import { HeroCard } from "./HeroCard";
import { Reveal } from "@/components/ui/Reveal";
import { IArrowUpRight, IPlay, IGlobe } from "@/components/ui/icons";

export function Hero() {
  return (
    <section className="ink-section relative overflow-hidden pt-[110px] pb-20 md:pt-[136px] md:pb-28">
      <div className="dotgrid absolute inset-0 text-white" aria-hidden />
      {/* soft aurora */}
      <div
        className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(23,185,129,0.5), transparent 60%)" }}
        aria-hidden
      />

      <div className="container-page relative grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-10 items-center">
        <div>
          <Reveal>
            <span className="eyebrow on-ink">
              <IGlobe width={14} height={14} /> Diaspora infrastructure · trust layer
            </span>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-5 text-[clamp(2.5rem,6vw,4.4rem)] leading-[0.98] text-balance">
              Build home
              <br />
              from <span className="italic" style={{ color: "var(--gold-bright)" }}>anywhere</span>.
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-[17px] md:text-[18.5px] leading-relaxed text-on-ink-muted text-pretty">
              Africans abroad send billions home to build — and lose it to diverted funds and stalled
              projects they can&apos;t supervise. Banlolé is the layer of trust between you and the
              ground: <span className="text-on-ink font-medium">verified people, milestone-locked
              funds, and independent proof of progress.</span>
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/demo" className="btn btn-primary text-[15.5px]">
                <IPlay width={15} height={15} /> Watch a build unfold
              </Link>
              <a href="#problem" className="btn btn-ghost on-ink text-[15.5px]">
                Why it matters <IArrowUpRight width={17} height={17} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Stat k="$95B+" v="sent to the region a year" />
              <span className="w-px h-9 bg-line-ink hidden sm:block" />
              <Stat k="0" v="funds released without proof" />
              <span className="w-px h-9 bg-line-ink hidden sm:block" />
              <Stat k="4 in 5" v="would use milestone escrow" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={160} className="lg:pl-4">
          <HeroCard />
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <p className="text-[22px] font-semibold mono text-on-ink leading-none">{k}</p>
      <p className="text-[12.5px] text-on-ink-muted mt-1 max-w-[9rem] leading-tight">{v}</p>
    </div>
  );
}
