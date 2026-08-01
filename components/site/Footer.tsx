import Link from "next/link";
import { Wordmark } from "@/components/ui/Logo";
import { brand } from "@/lib/data";

export function Footer() {
  return (
    <footer className="ink-section relative overflow-hidden">
      <div className="dotgrid absolute inset-0 text-white" aria-hidden />
      <div className="container-page relative py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark onInk size={34} />
            <p className="mt-4 max-w-xs text-[15px] text-on-ink-muted text-pretty">
              {brand.promise} Verified people, milestone-locked funds, and independent proof of
              progress — so capital sent home does exactly what it was sent to do.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {brand.mechanism.map((m) => (
                <span key={m} className="chip on-ink text-[12.5px]">
                  {m}
                </span>
              ))}
            </div>
          </div>

          <FooterCol
            title="Product"
            links={[
              { label: "How it works", href: "#how" },
              { label: "Live demo", href: "/demo" },
              { label: "Not just houses", href: "#not-houses" },
              { label: "FAQ", href: "#faq" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { label: "The trust gap", href: "#problem" },
              { label: "Market & whitespace", href: "#market" },
              { label: "Get early access", href: "#waitlist" },
              { label: "hello@banlole.app", href: "mailto:hello@banlole.app" },
            ]}
          />
        </div>

        <div className="rule on-ink my-10" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-on-ink-muted">
          <p>© {new Date().getFullYear()} Banlolé. Build home, from anywhere.</p>
          <p className="max-w-md text-pretty">
            Escrow is the mechanism, not the product — funds are held with a regulated partner and
            released only against proven progress.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-[12px] uppercase tracking-[0.16em] mono text-gold-bright mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-[14.5px] text-on-ink hover:text-gold-bright transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
