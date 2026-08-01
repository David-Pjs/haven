"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/ui/Logo";
import { IMenu, IClose, IArrowUpRight } from "@/components/ui/icons";
import { nav } from "@/lib/data";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "color-mix(in srgb, var(--paper) 82%, transparent)" : "transparent",
        backdropFilter: scrolled ? "saturate(1.4) blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
      }}
    >
      <div className="container-page flex items-center justify-between h-[68px]">
        <Link href="/" aria-label="Banlolé home">
          <Wordmark size={32} onInk={!scrolled} />
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`px-3.5 py-2 rounded-full text-[14.5px] transition-colors ${
                scrolled
                  ? "text-fg-soft hover:text-fg hover:bg-black/[0.04]"
                  : "text-on-ink-muted hover:text-on-ink hover:bg-white/5"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link href="/demo" className={`btn btn-ghost !py-2.5 !px-4 text-[14px] ${scrolled ? "" : "on-ink"}`}>
            Live demo
          </Link>
          <a href="#waitlist" className="btn btn-primary !py-2.5 !px-4 text-[14px]">
            Get early access <IArrowUpRight width={16} height={16} />
          </a>
        </div>

        <button
          className={`md:hidden p-2 -mr-2 ${scrolled || open ? "text-fg" : "text-on-ink"}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <IClose /> : <IMenu />}
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="md:hidden fixed inset-0 top-[68px] z-40 bg-paper animate-[countpop_.3s_ease]">
          <div className="container-page py-6 flex flex-col gap-1">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3.5 text-lg font-display border-b border-line"
              >
                {n.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-6">
              <Link href="/demo" onClick={() => setOpen(false)} className="btn btn-ghost w-full">
                Open the live demo
              </Link>
              <a href="#waitlist" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Get early access
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
