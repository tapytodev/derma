"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navData } from "@/data/nav.data";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-[11px] tracking-[0.18em] font-medium text-foreground/80">
            {navData.logoMark}
          </span>
          <span className="font-serif text-xl text-foreground">{navData.logo}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {navData.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-foreground/75 hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <a
          href={navData.cta.href}
          target="_blank"
          rel="noopener"
          className="hidden md:inline-flex items-center px-5 h-10 rounded-full bg-primary text-primary-foreground text-sm hover:opacity-90 transition"
        >
          {navData.cta.label}
        </a>

        <button
          aria-label="Menü"
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 -mr-2 text-foreground"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/60 bg-background">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navData.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base text-foreground/80"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={navData.cta.href}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex items-center justify-center px-5 h-11 rounded-full bg-primary text-primary-foreground text-sm"
            >
              {navData.cta.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
