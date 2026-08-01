// Self-contained architectural "proof photo" illustrations, one per
// build stage. Flat, warm, brand-tinted — renders identically offline.

type Kind = "foundation" | "blocks" | "roof" | "finish";

export function Scene({ kind, className = "" }: { kind: Kind; className?: string }) {
  const id = `sc-${kind}`;
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Site photo — ${kind} stage`}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe3c7" />
          <stop offset="1" stopColor="#f6efe0" />
        </linearGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b088" />
          <stop offset="1" stopColor="#a98d63" />
        </linearGradient>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe6d4" />
          <stop offset="1" stopColor="#ddceb0" />
        </linearGradient>
      </defs>

      {/* sky + sun */}
      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      <circle cx="330" cy="58" r="30" fill="#f4d488" opacity="0.55" />
      <path d="M0 96 q60 -26 130 -6 q80 22 150 -2 q70 -20 120 2 V300 H0Z" fill="#e7dcc2" opacity="0.6" />

      {kind === "foundation" && <Foundation g={`${id}-ground`} />}
      {kind === "blocks" && <Blocks w={`${id}-wall`} />}
      {kind === "roof" && <Roof w={`${id}-wall`} />}
      {kind === "finish" && <Finish />}

      {/* ground */}
      <rect x="0" y="232" width="400" height="68" fill={`url(#${id}-ground)`} />
      <path d="M0 232 q100 -10 200 0 t200 0" fill="none" stroke="#8f7550" strokeWidth="1.4" opacity="0.5" />
    </svg>
  );
}

function Foundation({ g }: { g: string }) {
  return (
    <g>
      {/* trench outline */}
      <g stroke="#7a6240" strokeWidth="2" fill={`url(#${g})`}>
        <path d="M96 232 l40 -30 h150 l40 30 Z" opacity="0.9" />
      </g>
      <path d="M120 214 h160 M120 214 l-20 18 M280 214 l20 18" stroke="#5f4c2f" strokeWidth="2" fill="none" opacity="0.6" />
      {/* rebar grid in trench */}
      <g stroke="#0e7a54" strokeWidth="1.5" opacity="0.85">
        <path d="M132 210 v-14 M156 210 v-18 M180 210 v-14 M204 210 v-18 M228 210 v-14 M252 210 v-18 M276 210 v-14" />
        <path d="M126 200 h158 M126 190 h158" />
      </g>
      {/* concrete blocks stacked */}
      <g fill="#d9c8a6" stroke="#b39c72" strokeWidth="1">
        <rect x="300" y="206" width="26" height="12" /><rect x="300" y="218" width="26" height="12" />
        <rect x="328" y="212" width="26" height="12" />
      </g>
      {/* level/tripod marker */}
      <g stroke="#14110b" strokeWidth="1.6" opacity="0.7">
        <path d="M74 232 l6 -30 l6 30 M80 202 v-8" />
        <circle cx="80" cy="192" r="4" fill="#b8893b" stroke="none" />
      </g>
    </g>
  );
}

function Blocks({ w }: { w: string }) {
  return (
    <g>
      {/* raised block walls to lintel */}
      <rect x="108" y="150" width="184" height="82" fill={`url(#${w})`} stroke="#c3b088" strokeWidth="1.4" />
      {/* block courses */}
      <g stroke="#cdbc98" strokeWidth="1" opacity="0.8">
        <path d="M108 164 h184 M108 178 h184 M108 192 h184 M108 206 h184 M108 220 h184" />
        <path d="M130 150 v14 M152 164 v14 M174 150 v14 M196 164 v14 M218 150 v14 M240 164 v14 M262 150 v14" />
      </g>
      {/* openings: door + windows */}
      <rect x="188" y="184" width="26" height="48" fill="#b7a680" stroke="#9a8963" strokeWidth="1.2" />
      <rect x="132" y="176" width="30" height="26" fill="#c7d8cf" stroke="#9a8963" strokeWidth="1.2" />
      <rect x="240" y="176" width="30" height="26" fill="#c7d8cf" stroke="#9a8963" strokeWidth="1.2" />
      {/* lintel band (fresh concrete) */}
      <rect x="104" y="150" width="192" height="8" fill="#e7ddca" stroke="#c3b088" strokeWidth="1" />
      {/* scaffolding */}
      <g stroke="#0e7a54" strokeWidth="1.6" opacity="0.75">
        <path d="M296 150 v82 M312 150 v82 M296 176 h16 M296 202 h16" />
      </g>
    </g>
  );
}

function Roof({ w }: { w: string }) {
  return (
    <g>
      <rect x="108" y="150" width="184" height="82" fill={`url(#${w})`} stroke="#c3b088" strokeWidth="1.4" />
      <rect x="188" y="184" width="26" height="48" fill="#b7a680" stroke="#9a8963" strokeWidth="1.2" />
      <rect x="132" y="176" width="30" height="26" fill="#c7d8cf" stroke="#9a8963" strokeWidth="1.2" />
      <rect x="240" y="176" width="30" height="26" fill="#c7d8cf" stroke="#9a8963" strokeWidth="1.2" />
      {/* trusses */}
      <g stroke="#8a6a45" strokeWidth="2" fill="none">
        <path d="M100 150 L200 108 L300 150" />
        <path d="M120 150 L200 116 M280 150 L200 116 M200 108 v42" opacity="0.8" />
      </g>
      {/* roof sheets */}
      <path d="M100 150 L200 108 L206 112 L112 156 Z" fill="#7c4a33" opacity="0.9" />
      <path d="M300 150 L200 108 L194 112 L288 156 Z" fill="#8a5238" opacity="0.9" />
      <g stroke="#5f3826" strokeWidth="1" opacity="0.7">
        <path d="M118 130 l90 -38 M140 140 l86 -36" />
      </g>
    </g>
  );
}

function Finish() {
  return (
    <g>
      <rect x="104" y="148" width="192" height="84" fill="#f3ece0" stroke="#d8c9ac" strokeWidth="1.4" />
      {/* pediment roof */}
      <path d="M96 150 L200 104 L304 150 Z" fill="#0e3f2e" />
      <path d="M96 150 L200 104 L304 150" fill="none" stroke="#b8893b" strokeWidth="2" />
      {/* door */}
      <rect x="186" y="188" width="28" height="44" fill="#0e7a54" />
      <path d="M200 188 v44" stroke="#0b3f2e" strokeWidth="1" />
      <circle cx="207" cy="210" r="1.6" fill="#d9b061" />
      {/* windows lit */}
      <rect x="128" y="178" width="30" height="30" fill="#f4d488" stroke="#c9a24b" strokeWidth="1.4" />
      <rect x="242" y="178" width="30" height="30" fill="#f4d488" stroke="#c9a24b" strokeWidth="1.4" />
      <path d="M143 178 v30 M128 193 h30 M257 178 v30 M242 193 h30" stroke="#c9a24b" strokeWidth="1" />
      {/* path + shrubs */}
      <path d="M200 232 l-16 0 -8 -0 M192 232 l8 -12 8 12" fill="#c9b088" />
      <circle cx="118" cy="226" r="9" fill="#0e7a54" opacity="0.85" />
      <circle cx="284" cy="226" r="9" fill="#0e7a54" opacity="0.85" />
    </g>
  );
}
