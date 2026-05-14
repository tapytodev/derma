"use client";

import {
  Sparkles, Droplets, Layers, Zap, Sun, ShieldCheck,
  Syringe, FlaskConical, Sparkle, Activity,
} from "lucide-react";
import type { ComponentType } from "react";
import { servicesData } from "@/data/services.data";

const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Sparkles, Droplets, Layers, Zap, Sun, ShieldCheck,
  Syringe, FlaskConical, Sparkle, Activity,
};

export default function Services() {
  return (
    <section id="hizmetler" className="border-t border-border/60 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 lg:mb-20">
          <div className="lg:col-span-5">
            <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
              <span className="w-8 h-px bg-secondary/60" />
              {servicesData.eyebrow}
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight text-foreground">
              {servicesData.title}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-base text-muted-foreground leading-relaxed">
              {servicesData.description}
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border/60">
          {servicesData.items.map((item) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={item.title}
                className="group p-8 lg:p-10 border-b border-r border-border/60 bg-background/40 hover:bg-background transition-colors"
              >
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center mb-6 text-primary group-hover:border-primary/60 transition-colors">
                  <Icon size={18} />
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
