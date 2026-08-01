import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...p,
});

export const IShield = (p: P) => (
  <svg {...base(p)}><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" /><path d="M9 12l2 2 4-4" /></svg>
);
export const IWorkspace = (p: P) => (
  <svg {...base(p)}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 4v5" /><path d="M11 13h6M11 16h4" /></svg>
);
export const IEscrow = (p: P) => (
  <svg {...base(p)}><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M7 8V6a5 5 0 0 1 10 0v2" /><circle cx="12" cy="14" r="1.6" /></svg>
);
export const ICamera = (p: P) => (
  <svg {...base(p)}><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13" r="3.2" /></svg>
);
export const ILive = (p: P) => (
  <svg {...base(p)}><path d="M3 12h4l2 6 4-14 2 8h6" /></svg>
);
export const ILedger = (p: P) => (
  <svg {...base(p)}><path d="M6 3h9l4 4v14H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M15 3v4h4M9 12h6M9 16h4" /></svg>
);
export const IHouse = (p: P) => (
  <svg {...base(p)}><path d="M4 11l8-6 8 6" /><path d="M6 10v9h12v-9" /><path d="M10 19v-5h4v5" /></svg>
);
export const IShop = (p: P) => (
  <svg {...base(p)}><path d="M4 9l1-4h14l1 4" /><path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" /><path d="M5 11v8h14v-8" /><path d="M9 19v-4h4v4" /></svg>
);
export const IClinic = (p: P) => (
  <svg {...base(p)}><rect x="4" y="6" width="16" height="14" rx="2" /><path d="M12 9v6M9 12h6" /><path d="M8 6V4h8v2" /></svg>
);
export const IBorehole = (p: P) => (
  <svg {...base(p)}><path d="M12 3c3 4 5 6.5 5 9.5A5 5 0 0 1 7 12.5C7 9.5 9 7 12 3Z" /></svg>
);
export const ISchool = (p: P) => (
  <svg {...base(p)}><path d="M3 9l9-4 9 4-9 4-9-4Z" /><path d="M7 11v5c0 1 2 2 5 2s5-1 5-2v-5" /><path d="M21 9v5" /></svg>
);
export const ICompound = (p: P) => (
  <svg {...base(p)}><path d="M3 20V9l5-3 5 3M13 20V6l4-2 4 2v14" /><path d="M2 20h20M6 12v3M9.5 12v3M17 9v3M17 15v2" /></svg>
);
export const ICheck = (p: P) => (
  <svg {...base(p)}><path d="M4 12.5l5 5 11-11" /></svg>
);
export const ICheckCircle = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M8 12.2l2.6 2.6L16 9.4" /></svg>
);
export const IArrow = (p: P) => (
  <svg {...base(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ILock = (p: P) => (
  <svg {...base(p)}><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
);
export const IStar = (p: P) => (
  <svg {...{ ...base(p), fill: "currentColor", stroke: "none" }}><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17.9 6.8 20.6l1-5.8L3.5 9.7l5.9-.9L12 3.5Z" /></svg>
);
export const IPin = (p: P) => (
  <svg {...base(p)}><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const IGlobe = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.5 4 5.7 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.7-4-9s1.4-6.5 4-9Z" /></svg>
);
export const IArrowUpRight = (p: P) => (
  <svg {...base(p)}><path d="M7 17L17 7M8 7h9v9" /></svg>
);
export const IPlay = (p: P) => (
  <svg {...{ ...base(p), fill: "currentColor", stroke: "none" }}><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
);
export const IMenu = (p: P) => (
  <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IClose = (p: P) => (
  <svg {...base(p)}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IReceipt = (p: P) => (
  <svg {...base(p)}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h6" /></svg>
);
export const IQuote = (p: P) => (
  <svg {...{ ...base(p), fill: "currentColor", stroke: "none" }}><path d="M10 7c-3 1-5 3.5-5 7v3h6v-6H7.5c.2-1.6 1.2-2.8 2.5-3.4L10 7Zm9 0c-3 1-5 3.5-5 7v3h6v-6h-3.5c.2-1.6 1.2-2.8 2.5-3.4L19 7Z" /></svg>
);

export const iconMap = {
  shield: IShield,
  workspace: IWorkspace,
  escrow: IEscrow,
  camera: ICamera,
  live: ILive,
  ledger: ILedger,
  house: IHouse,
  shop: IShop,
  clinic: IClinic,
  borehole: IBorehole,
  school: ISchool,
  compound: ICompound,
} as const;

export type IconKey = keyof typeof iconMap;
