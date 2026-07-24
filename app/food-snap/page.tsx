"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { FoodSnapResult } from "@/lib/schemas";
import { fireStreakBurst } from "@/lib/burst";
import { Logo } from "@/components/Logo";
import { ForkKnifeIcon } from "@/components/Icons";

const STREAK_KEY = "haven_food_streak";
const UNRECOGNIZED_LABEL = "Not sure what this is";
const RING_RADIUS = 22;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function isFoodRecognized(result: FoodSnapResult): boolean {
  return result.food_name !== UNRECOGNIZED_LABEL;
}

export default function FoodSnapPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<FoodSnapResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const streakRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STREAK_KEY);
    setStreak(stored ? Number(stored) : 0);
  }, []);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreview(dataUrl);
      void submitImage(dataUrl);
    };
    reader.readAsDataURL(file);
  }

  async function submitImage(dataUrl: string) {
    setIsLoading(true);
    try {
      const response = await fetch("/api/food-snap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: dataUrl }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong");
      }
      const data: FoodSnapResult = await response.json();
      setResult(data);

      if (isFoodRecognized(data)) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        window.localStorage.setItem(STREAK_KEY, String(nextStreak));

        const rect = streakRef.current?.getBoundingClientRect();
        if (rect) {
          void fireStreakBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  const ringProgress = (streak % 7) / 7;

  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-10 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Back to Haven"
              className="text-lg text-muted hover:text-accent transition-colors"
            >
              ←
            </Link>
            <Logo />
          </div>
          <StreakBadge ref={streakRef} streak={streak} progress={ringProgress} />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display mt-6 text-4xl sm:text-5xl leading-[1.05] tracking-tight"
        >
          Snap what
          <br />
          you&rsquo;re eating.
        </motion.h1>
        <p className="mt-4 max-w-md text-muted">
          Built for jollof, garri, amala, suya, indomie — not quinoa. One honest
          swap, no guilt.
        </p>

        <label className="mt-8 block cursor-pointer bg-surface border border-line px-6 py-10 text-center hover:border-accent transition-colors">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />
          {preview ? (
            <motion.img
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              src={preview}
              alt="Your meal"
              className="mx-auto max-h-64 object-contain"
            />
          ) : (
            <span className="text-muted">Tap to photograph your meal</span>
          )}
        </label>

        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-6 flex items-center gap-3 text-muted"
            >
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full bg-accent"
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </span>
              Reading your plate…
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <p className="mt-6 text-urgent border-l-2 border-urgent pl-4">{error}</p>
        )}

        <AnimatePresence>
          {result && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
              className="mt-10 bg-surface border border-line"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    Identified
                  </p>
                  <p className="font-display mt-1 text-3xl">{result.food_name}</p>
                </div>
                {isFoodRecognized(result) && (
                  <div className="shrink-0 bg-accent-soft px-4 py-2 text-right">
                    <p className="font-display text-2xl text-accent leading-none">
                      {result.estimated_calories}
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-accent/80">
                      kcal approx.
                    </p>
                  </div>
                )}
              </div>

              <div className="px-6 py-5">
                <p className="text-lg">{result.notes}</p>

                {isFoodRecognized(result) && (
                  <div className="mt-5 flex items-start gap-3 border-l-2 border-accent bg-accent-soft/60 px-4 py-4">
                    <ForkKnifeIcon className="h-5 w-5 mt-0.5 text-accent shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-accent">Build a better plate</p>
                      <p className="mt-1">{result.swap_suggestion}</p>
                      <p className="mt-1 text-sm text-muted">{result.swap_cost_delta}</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

type StreakBadgeProps = {
  streak: number;
  progress: number;
  ref: React.Ref<HTMLDivElement>;
};

function StreakBadge({ streak, progress, ref }: StreakBadgeProps) {
  return (
    <div ref={ref} className="flex items-center gap-2">
      <div className="relative h-12 w-12">
        <svg viewBox="0 0 52 52" className="h-12 w-12 -rotate-90">
          <circle
            cx="26"
            cy="26"
            r={RING_RADIUS}
            fill="none"
            stroke="var(--line)"
            strokeWidth="4"
          />
          <motion.circle
            cx="26"
            cy="26"
            r={RING_RADIUS}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
            animate={{
              strokeDashoffset: RING_CIRCUMFERENCE * (1 - Math.max(progress, 0.04)),
            }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xs font-medium">
          {streak}
        </span>
      </div>
      <span className="text-sm text-muted">
        {streak === 1 ? "meal logged" : "meals logged"}
      </span>
    </div>
  );
}
