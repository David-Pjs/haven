import type { Metadata } from "next";
import { TrustRoom } from "@/components/demo/TrustRoom";

export const metadata: Metadata = {
  title: "Live demo — a project trust room",
  description:
    "Walk through a real Banlolé project: approve a milestone, watch escrow funds release against geo-tagged proof, and see the tamper-proof record update in real time.",
};

export default function DemoPage() {
  return <TrustRoom />;
}
