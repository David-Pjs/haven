"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type LogoProps = {
  size?: "sm" | "lg";
  animated?: boolean;
};

export function Logo({ size = "sm", animated = false }: LogoProps) {
  const dimension = size === "lg" ? 44 : 28;
  const textClass = size === "lg" ? "text-2xl" : "text-lg";

  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 40 40"
        className="shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="18.5"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.5"
          className="transition-transform duration-300 group-hover:scale-105 origin-center"
        />
        {animated ? (
          <motion.path
            d="M6 20 L14 20 L17 13 L21 27 L24 20 L34 20"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        ) : (
          <path
            d="M6 20 L14 20 L17 13 L21 27 L24 20 L34 20"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <span className={`font-display ${textClass} tracking-tight`}>Haven</span>
    </Link>
  );
}
