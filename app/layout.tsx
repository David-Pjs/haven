import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://banlole.app"),
  title: {
    default: "Banlolé — the trust layer for diaspora building",
    template: "%s · Banlolé",
  },
  description:
    "Africans abroad send billions home to build — and lose it to diverted funds and stalled projects they can't supervise. Banlolé verifies the people, locks funds in milestone escrow, and gives senders independent proof of progress. Build home, from anywhere.",
  keywords: [
    "diaspora",
    "escrow",
    "milestone payments",
    "Africa",
    "construction",
    "remittance",
    "trust",
    "verified contractors",
  ],
  openGraph: {
    title: "Banlolé — build home, from anywhere",
    description:
      "Verified people. Milestone-locked funds. Independent proof of progress. The trust layer for Africans building from abroad.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
