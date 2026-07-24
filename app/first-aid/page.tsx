"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { FirstAidApiResponse } from "@/lib/schemas";
import { Logo } from "@/components/Logo";

const stepsContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const stepItem = {
  hidden: { opacity: 0, x: -12 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function FirstAidPage() {
  const [situation, setSituation] = useState("");
  const [result, setResult] = useState<FirstAidApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/first-aid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong");
      }
      const data: FirstAidApiResponse = await response.json();
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  const isUrgent = result?.danger_level === "call_emergency_now";

  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-10 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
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

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display mt-6 text-4xl sm:text-5xl leading-[1.05] tracking-tight"
        >
          What&rsquo;s happening,
          <br />
          right now?
        </motion.h1>
        <p className="mt-4 max-w-md text-muted">
          Describe it exactly as you see it. English or Pidgin, doesn&rsquo;t matter.
          This works even with no signal.
        </p>

        <form onSubmit={handleSubmit} className="mt-8">
          <textarea
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
            placeholder="E.g. 'Person just fall down, im no dey respond, im dey breathe strange...'"
            rows={4}
            required
            className="w-full resize-none rounded-none border-b-2 border-line bg-transparent py-3 text-lg outline-none placeholder:text-muted/60 focus:border-accent transition-colors"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="mt-6 bg-urgent text-white px-8 py-3 text-sm tracking-wide uppercase font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {isLoading ? "Reading the situation…" : "Get steps now"}
          </motion.button>
        </form>

        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-6 flex items-center gap-3 text-muted"
            >
              <motion.span
                className="h-3 w-3 rounded-full bg-urgent"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.1, repeat: Infinity }}
              />
              Working out the safest steps…
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <p className="mt-6 text-urgent border-l-2 border-urgent pl-4">{error}</p>
        )}

        <AnimatePresence>
          {result && (
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`mt-10 border-l-4 pl-6 py-2 ${
                isUrgent ? "border-urgent" : "border-accent"
              }`}
            >
              <motion.p
                animate={
                  isUrgent
                    ? { opacity: [1, 0.55, 1] }
                    : { opacity: 1 }
                }
                transition={{ duration: 1.2, repeat: isUrgent ? Infinity : 0 }}
                className={`text-xs uppercase tracking-[0.2em] font-medium ${
                  isUrgent ? "text-urgent" : "text-accent"
                }`}
              >
                {result.danger_level === "call_emergency_now"
                  ? "Call for help now"
                  : result.danger_level === "urgent"
                    ? "Act quickly"
                    : "Keep watching"}
              </motion.p>
              <p className="mt-2 font-display text-2xl">{result.summary}</p>
              <motion.ol
                variants={stepsContainer}
                initial="hidden"
                animate="show"
                className="mt-6 space-y-4"
              >
                {result.steps.map((step, index) => (
                  <motion.li key={step} variants={stepItem} className="flex gap-4">
                    <span className="font-display text-2xl text-muted/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-1 text-lg">{step}</span>
                  </motion.li>
                ))}
              </motion.ol>
              {isUrgent && <NearbyHospitals />}

              <p className="mt-8 text-sm text-muted">
                This is first-aid guidance, not a diagnosis. Get professional medical help as soon as you can.
              </p>
              {result.source_name && (
                <p className="mt-2 text-xs text-muted">
                  Steps grounded in{" "}
                  <a
                    href={result.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-accent"
                  >
                    {result.source_name}
                  </a>
                  .
                </p>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

type Hospital = {
  name: string;
  lat: number;
  lon: number;
  distanceKm: number;
};

function NearbyHospitals() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  async function handleFind() {
    setStatus("loading");
    if (!navigator.geolocation) {
      setStatus("error");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const response = await fetch("/api/nearby-hospitals", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              lat: position.coords.latitude,
              lon: position.coords.longitude,
            }),
          });
          const data = await response.json();
          setHospitals(data.hospitals ?? []);
          setStatus("done");
        } catch {
          setStatus("error");
        }
      },
      () => setStatus("error"),
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-6"
    >
      {status === "idle" && (
        <button
          type="button"
          onClick={handleFind}
          className="border border-urgent px-5 py-2.5 text-sm font-medium text-urgent hover:bg-urgent-soft transition-colors"
        >
          Find nearby hospitals →
        </button>
      )}
      {status === "loading" && (
        <p className="text-sm text-muted">Finding hospitals near you…</p>
      )}
      {status === "error" && (
        <p className="text-sm text-muted">
          Couldn&rsquo;t get your location. Call emergency services directly.
        </p>
      )}
      {status === "done" && (
        <div className="bg-urgent-soft px-5 py-4">
          {hospitals.length === 0 ? (
            <p className="text-sm text-muted">No hospitals found nearby — call emergency services.</p>
          ) : (
            <ul className="space-y-2">
              {hospitals.map((hospital) => (
                <li key={hospital.name} className="flex items-baseline justify-between gap-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${hospital.lat},${hospital.lon}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-urgent hover:underline"
                  >
                    {hospital.name}
                  </a>
                  <span className="text-xs text-muted shrink-0">{hospital.distanceKm} km</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </motion.div>
  );
}
