"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqData } from "@/data/faq.data";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-t border-border/60">
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="mb-14 max-w-2xl">
          <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
            <span className="w-8 h-px bg-secondary/60" />
            {faqData.eyebrow}
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl leading-tight">
            {faqData.title}
          </h2>
        </div>

        <div className="border-t border-border">
          {faqData.items.map((item, i) => {
            const active = open === i;
            return (
              <div key={i} className="border-b border-border">
                <button
                  onClick={() => setOpen(active ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 lg:py-7 text-left"
                >
                  <span className="font-serif text-lg lg:text-xl text-foreground">
                    {item.q}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground/70 shrink-0">
                    {active ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                {active && (
                  <p className="pb-7 pr-14 text-sm text-muted-foreground leading-relaxed max-w-3xl">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
