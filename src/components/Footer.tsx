import Link from "next/link";
import { footerData } from "@/data/footer.data";
import { commonData } from "@/data/common.data";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-[11px] tracking-[0.18em]">
                DS
              </span>
              <span className="font-serif text-xl">{footerData.brand}</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              {footerData.description}
            </p>
          </div>

          {footerData.columns.map((col) => (
            <div key={col.title} className="md:col-span-2 lg:col-span-2">
              <div className="text-[11px] tracking-[0.18em] text-muted-foreground mb-4">
                {col.title.toUpperCase()}
              </div>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-foreground/80 hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3 lg:col-span-3">
            <div className="text-[11px] tracking-[0.18em] text-muted-foreground mb-4">
              ÇALIŞMA SAATLERİ
            </div>
            <ul className="space-y-2">
              {commonData.hours.map((h) => (
                <li key={h.day} className="text-sm flex justify-between gap-4">
                  <span className="text-foreground/80">{h.day}</span>
                  <span className="text-muted-foreground">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {footerData.brand}. {footerData.legal}
          </p>
          <p className="text-xs text-muted-foreground/70">
            Powered by{" "}
            <a
              href="https://tapy.to"
              target="_blank"
              rel="noopener"
              className="underline underline-offset-2 hover:text-foreground/80"
            >
              tapy.to
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
