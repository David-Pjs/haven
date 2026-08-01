// Banlolé mark: a rooftop shielding a locked keystone —
// "shelter + safeguarded funds" in one glyph.
export function Mark({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="var(--emerald-deep)" />
      <rect x="1" y="1" width="38" height="38" rx="11" stroke="url(#mkstroke)" strokeOpacity="0.5" />
      {/* roof */}
      <path d="M9 20.5 20 11l11 9.5" stroke="var(--gold-bright)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* shield/house body */}
      <path d="M12 20v8.5h16V20" stroke="#EAF6EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* keystone lock */}
      <rect x="17" y="21.5" width="6" height="5.5" rx="1.4" fill="var(--emerald-bright)" />
      <path d="M18.4 21.5v-1a1.6 1.6 0 0 1 3.2 0v1" stroke="#EAF6EE" strokeWidth="1.5" strokeLinecap="round" />
      <defs>
        <linearGradient id="mkstroke" x1="0" y1="0" x2="40" y2="40">
          <stop stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Wordmark({
  onInk = false,
  size = 34,
}: {
  onInk?: boolean;
  size?: number;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <Mark size={size} />
      <span
        className="font-display leading-none"
        style={{ fontSize: size * 0.66, color: onInk ? "var(--on-ink)" : "var(--fg)", fontWeight: 600 }}
      >
        Banlol<span style={{ color: "var(--gold)" }}>é</span>
      </span>
    </span>
  );
}
