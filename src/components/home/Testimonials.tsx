"use client";

import { Quote } from "lucide-react";
import { testimonialsData } from "@/data/testimonials.data";

export default function Testimonials() {
  return (
    <section className="border-t border-border/60 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="mb-16 max-w-2xl">
          <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
            <span className="w-8 h-px bg-secondary/60" />
            {testimonialsData.eyebrow}
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl leading-tight">
            {testimonialsData.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonialsData.items.map((t, i) => (
            <figure
              key={i}
              className="bg-background border border-border p-8 lg:p-10 flex flex-col"
            >
              <Quote size={22} className="text-secondary mb-6" />
              <blockquote className="font-serif text-xl lg:text-2xl text-foreground leading-snug flex-1">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-border/60">
                <div className="text-sm font-medium text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground mt-1 tracking-wide">
                  {t.role}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
