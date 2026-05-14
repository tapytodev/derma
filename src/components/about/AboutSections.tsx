"use client";

import Image from "next/image";
import {
  PackageOpen, Sparkles, Gauge, SprayCan, FileSignature, Folder,
} from "lucide-react";
import type { ComponentType } from "react";
import { aboutData } from "@/data/about.data";

const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  PackageOpen, Sparkles, Gauge, SprayCan, FileSignature, Folder,
};

export default function AboutSections() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
                <span className="w-8 h-px bg-secondary/60" />
                {aboutData.hero.eyebrow}
              </div>
              <h1 className="font-serif text-5xl lg:text-6xl leading-[1.05] text-foreground">
                {aboutData.hero.title}
              </h1>
              <p className="mt-7 text-lg text-muted-foreground leading-relaxed max-w-xl">
                {aboutData.hero.description}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                <Image
                  src={aboutData.hero.image}
                  alt={aboutData.hero.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width:1024px) 40vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story / Philosophy */}
      <section className="border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
                <span className="w-8 h-px bg-secondary/60" />
                {aboutData.story.eyebrow}
              </div>
              <h2 className="font-serif text-4xl lg:text-5xl leading-tight">
                {aboutData.story.title}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 space-y-6">
              {aboutData.story.paragraphs.map((p, i) => (
                <p key={i} className="text-base text-foreground/80 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="border-b border-border/60 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="max-w-2xl mb-14">
            <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
              <span className="w-8 h-px bg-secondary/60" />
              {aboutData.facility.eyebrow}
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight mb-5">
              {aboutData.facility.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {aboutData.facility.description}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {aboutData.facility.images.map((img, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-md ${
                  i === 0 ? "aspect-[3/4] lg:aspect-[3/4]" : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width:1024px) 22vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hygiene */}
      <section>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="max-w-2xl mb-16">
            <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
              <span className="w-8 h-px bg-secondary/60" />
              {aboutData.hygiene.eyebrow}
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight mb-5">
              {aboutData.hygiene.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {aboutData.hygiene.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {aboutData.hygiene.items.map((item) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <div key={item.title} className="pt-7 border-t border-border">
                  <Icon size={20} className="text-secondary mb-5" />
                  <h3 className="font-serif text-xl text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
