import { Reveal } from "@/components/ui/Reveal";

export function SectionHead({
  eyebrow,
  title,
  lead,
  onInk = false,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  onInk?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl`}>
      <Reveal>
        <span className={`eyebrow ${onInk ? "on-ink" : ""}`}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={60}>
        <h2 className={`mt-4 text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.03] text-balance ${onInk ? "text-on-ink" : ""}`}>
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={120}>
          <p
            className={`mt-5 text-[16.5px] leading-relaxed text-pretty ${
              onInk ? "text-on-ink-muted" : "text-fg-soft"
            }`}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
