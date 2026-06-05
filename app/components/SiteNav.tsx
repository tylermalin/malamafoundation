"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "Mission", href: "#mission" },
  { label: "Programs", href: "#programs" },
  { label: "Initiatives", href: "#initiatives" },
  { label: "Impact", href: "#impact" },
  { label: "Get Involved", href: "#involved" },
];

const DONATE = "https://givebutter.com/98FzY6";

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 group">
      <span className="grid h-7 w-7 place-items-center rounded-[6px] border border-border-mid bg-surface-2">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
          <path
            d="M12 21c0-5 0-8 3.2-11.2C12 9.8 9.5 8.2 8.5 4.5 7 9 6 12.5 7.4 16.2 8.4 18.8 10 20 12 21Z"
            fill="var(--color-lime)"
          />
        </svg>
      </span>
      <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-cream">
        Mālama <span className="text-faint">Foundation</span>
      </span>
    </a>
  );
}

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border-soft bg-base/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-cream"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={DONATE}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-lime px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-base hover:bg-cream sm:inline-block"
          >
            Support Us
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-md border border-border-mid text-cream md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-px w-4 bg-current transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute left-0 top-1.5 h-px w-4 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-3 h-px w-4 bg-current transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border-soft bg-base/95 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] text-muted hover:bg-surface-2 hover:text-cream"
              >
                {l.label}
              </a>
            ))}
            <a
              href={DONATE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-lime px-4 py-2.5 text-center font-mono text-[12px] uppercase tracking-[0.12em] text-base"
            >
              Support Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
