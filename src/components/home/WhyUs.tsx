"use client";

import {
  BadgeCheck, Stethoscope, FileText, Receipt, Shield, MessageCircle,
} from "lucide-react";
import type { ComponentType } from "react";
import { whyUsData } from "@/data/whyUs.data";

const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  BadgeCheck, Stethoscope, FileText, Receipt, Shield, MessageCircle,
};

export default function WhyUs() {
  return (
    <section className="border-t border-border/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="max-w-2xl mb-16">
          <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
            <span className="w-8 h-px bg-secondary/60" />
            {whyUsData.eyebrow}
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl leading-tight text-foreground mb-6">
            {whyUsData.title}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            {whyUsData.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {whyUsData.items.map((item) => {
            const Icon = iconMap[item.icon] || BadgeCheck;
            return (
              <div key={item.title} className="pt-8 border-t border-border">
                <Icon size={20} className="text-secondary mb-5" />
                <h3 className="font-serif text-xl text-foreground mb-3">{item.title}</h3>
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
