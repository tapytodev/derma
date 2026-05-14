"use client";

import { Phone, Mail, MapPin, Instagram, MessageCircle, Clock } from "lucide-react";
import type { ComponentType } from "react";
import { contactData } from "@/data/contact.data";
import { commonData } from "@/data/common.data";

const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Phone, Mail, MapPin, Instagram,
};

export default function ContactSections() {
  return (
    <>
      <section className="border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 lg:pt-20 pb-16 lg:pb-20">
          <div className="max-w-3xl">
            <div className="text-[11px] tracking-[0.22em] text-muted-foreground mb-5 flex items-center gap-3">
              <span className="w-8 h-px bg-secondary/60" />
              {contactData.hero.eyebrow}
            </div>
            <h1 className="font-serif text-5xl lg:text-6xl leading-[1.05] text-foreground mb-6">
              {contactData.hero.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {contactData.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
                {contactData.channels.map((c) => {
                  const Icon = iconMap[c.icon] || Phone;
                  return (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener"
                      className="group pt-6 border-t border-border block"
                    >
                      <div className="flex items-center gap-3 mb-4 text-secondary">
                        <Icon size={18} />
                        <span className="text-[11px] tracking-[0.18em] text-muted-foreground">
                          {c.label.toUpperCase()}
                        </span>
                      </div>
                      <div className="font-serif text-xl lg:text-2xl text-foreground group-hover:text-primary transition-colors">
                        {c.value}
                      </div>
                    </a>
                  );
                })}

                <div className="pt-6 border-t border-border sm:col-span-2">
                  <div className="flex items-center gap-3 mb-4 text-secondary">
                    <Clock size={18} />
                    <span className="text-[11px] tracking-[0.18em] text-muted-foreground">
                      ÇALIŞMA SAATLERİ
                    </span>
                  </div>
                  <ul className="space-y-2 max-w-md">
                    {commonData.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex justify-between text-base border-b border-border/40 pb-2"
                      >
                        <span className="text-foreground/85">{h.day}</span>
                        <span className="text-muted-foreground">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-primary text-primary-foreground p-8 lg:p-10 rounded-md h-full flex flex-col">
                <MessageCircle size={28} className="mb-6 opacity-90" />
                <h3 className="font-serif text-2xl lg:text-3xl leading-tight mb-4">
                  {contactData.whatsappCard.title}
                </h3>
                <p className="text-sm opacity-85 leading-relaxed mb-8">
                  {contactData.whatsappCard.description}
                </p>
                <a
                  href={commonData.whatsapp.url}
                  target="_blank"
                  rel="noopener"
                  className="mt-auto inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-background text-foreground text-sm hover:bg-background/90 transition"
                >
                  <MessageCircle size={16} />
                  {contactData.whatsappCard.cta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="w-full h-[420px] lg:h-[520px] relative bg-muted">
          <iframe
            src={contactData.map.embed}
            title={contactData.map.title}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
