"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { heroData } from "@/data/hero.data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 lg:pt-20 pb-20 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-7 flex items-center gap-3">
              <span className="w-8 h-px bg-secondary/60" />
              {heroData.eyebrow}
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-tight text-foreground">
              {heroData.title}
            </h1>

            <p className="mt-7 text-lg text-muted-foreground max-w-xl leading-relaxed">
              {heroData.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={heroData.primaryCta.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-primary text-primary-foreground text-sm hover:opacity-90 transition"
              >
                <MessageCircle size={16} />
                {heroData.primaryCta.label}
              </a>
              <Link
                href={heroData.secondaryCta.href}
                className="inline-flex items-center gap-2 text-sm text-foreground/80 hover:text-foreground border-b border-foreground/30 hover:border-foreground pb-1 transition"
              >
                {heroData.secondaryCta.label}
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
              {heroData.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-3xl text-foreground">{s.value}</div>
                  <div className="text-[11px] tracking-[0.16em] text-muted-foreground mt-2">
                    {s.label.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image
                src={heroData.image}
                alt={heroData.imageAlt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden lg:flex flex-col bg-background border border-border px-5 py-4 max-w-[220px]">
              <span className="text-[10px] tracking-[0.2em] text-secondary mb-1">SERTİFİKALI</span>
              <span className="text-sm text-foreground/80 leading-snug">
                FDA & CE onaylı medikal cihazlar
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
