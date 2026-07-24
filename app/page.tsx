"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { FirstAidIcon, PlateIcon } from "@/components/Icons";
import type { ReactNode } from "react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-4xl px-6 py-14 sm:px-10 sm:py-24"
      >
        <motion.div variants={item} className="flex items-center justify-between">
          <Logo size="sm" />
          <p className="text-xs uppercase tracking-[0.25em] text-muted">
            Built with Gemma — GDG on Campus, LASU
          </p>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display relative mt-8 inline-block text-6xl sm:text-8xl leading-[0.95] tracking-tight"
        >
          Haven
          <svg
            viewBox="0 0 220 16"
            className="absolute -bottom-3 left-0 w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M2 10 L60 10 L72 2 L84 14 L96 4 L108 10 L218 10"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.6, ease: "easeInOut" }}
            />
            <motion.circle
              r="4"
              fill="var(--accent)"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 1, 1, 1, 1, 0],
                cx: [2, 60, 72, 84, 96, 108, 218],
                cy: [10, 10, 2, 14, 4, 10, 10],
              }}
              transition={{
                duration: 1.8,
                delay: 1.6,
                repeat: Infinity,
                repeatDelay: 0.9,
                ease: "linear",
              }}
            />
          </svg>
        </motion.h1>

        <motion.p
          variants={item}
          className="font-display mt-10 max-w-2xl text-2xl sm:text-3xl leading-snug text-foreground/90"
        >
          A quiet companion for the moments that matter.
        </motion.p>
        <motion.p variants={item} className="mt-5 max-w-xl text-lg text-muted">
          Haven helps you eat a little better every day, and know exactly what to
          do in the seconds that matter most. Runs on Gemma, on your device, with
          zero signal.
        </motion.p>

        <motion.div variants={item} className="mt-16 border-t border-line">
          <FeatureRow
            href="/first-aid"
            icon={<FirstAidIcon className="h-7 w-7 sm:h-8 sm:w-8 text-urgent" />}
            eyebrow="Right now"
            eyebrowClass="text-urgent"
            title="First Aid"
            description="Describe the emergency. Get life-saving steps immediately — offline."
            hoverBg="hover:bg-urgent-soft"
            arrowHoverClass="group-hover:text-urgent"
          />
          <FeatureRow
            href="/food-snap"
            icon={<PlateIcon className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />}
            eyebrow="Every day"
            eyebrowClass="text-accent"
            title="Food Snap"
            description="Photograph your meal. Get an honest read and one swap you can actually afford."
            hoverBg="hover:bg-accent-soft"
            arrowHoverClass="group-hover:text-accent"
          />
        </motion.div>

        <motion.p variants={item} className="mt-16 max-w-xl text-sm text-muted">
          Haven never diagnoses and never replaces a doctor. It&rsquo;s the reason
          you go see one before it&rsquo;s too late.
        </motion.p>
      </motion.div>
    </main>
  );
}

type FeatureRowProps = {
  href: string;
  icon: ReactNode;
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  hoverBg: string;
  arrowHoverClass: string;
};

function FeatureRow({
  href,
  icon,
  eyebrow,
  eyebrowClass,
  title,
  description,
  hoverBg,
  arrowHoverClass,
}: FeatureRowProps) {
  return (
    <Link
      href={href}
      className={`group flex items-baseline justify-between gap-6 border-b border-line py-8 transition-colors ${hoverBg}`}
    >
      <span className="flex items-start gap-4">
        <motion.span
          whileHover={{ rotate: -8, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="mt-1"
        >
          {icon}
        </motion.span>
        <span>
          <span className={`text-xs uppercase tracking-[0.2em] ${eyebrowClass}`}>{eyebrow}</span>
          <span className="font-display block text-4xl sm:text-5xl mt-2">{title}</span>
          <span className="mt-2 block max-w-md text-muted">{description}</span>
        </span>
      </span>
      <motion.span
        whileHover={{ x: 8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`font-display text-3xl text-muted shrink-0 ${arrowHoverClass}`}
      >
        →
      </motion.span>
    </Link>
  );
}
