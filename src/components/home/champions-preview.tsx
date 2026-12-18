"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { CHAMPIONS, CHAMPION_STATS } from "@/content/champions";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const TIER_BADGE: Record<string, string> = {
  gold: "bg-[#d6b25a]/15 text-[#f5d77a] border-[#d6b25a]/40",
  silver: "bg-[#c7ccd1]/10 text-[#e5e7eb] border-[#c7ccd1]/35",
  bronze: "bg-[#c58a5a]/10 text-[#f2c79a] border-[#c58a5a]/35",
};

export function ChampionsPreview() {
  const { t, lang } = useLang();
  const items = CHAMPIONS.slice(0, 4);

  return (
    <section className="border-b border-border bg-background py-20 md:py-28" id="champions">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t("champions.eyebrow")}
            title={t("champions.title")}
            subtitle={t("champions.subtitle")}
          />
          <Link
            href="/champions"
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-md border border-border px-5 text-sm font-bold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {t("champions.viewAll")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border lg:grid-cols-4">
          {[
            { v: CHAMPION_STATS.totalMedals, l: t("champions.totalMedals") },
            { v: CHAMPION_STATS.gold, l: t("champions.gold") },
            { v: CHAMPION_STATS.silver, l: t("champions.silver") },
            { v: CHAMPION_STATS.bronze, l: t("champions.bronze") },
          ].map((s) => (
            <div key={s.l} className="bg-surface p-5 md:p-7">
              <div className="font-display text-4xl uppercase leading-none tracking-[0.02em] text-foreground md:text-5xl">{s.v}</div>
              <p className="mt-2 text-sm font-semibold text-muted">{s.l}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((c) => (
            <Link
              key={c.slug}
              href="/champions"
              className="group overflow-hidden rounded-md border border-border bg-surface-elevated transition duration-200 hover:-translate-y-1 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className="relative aspect-[4/5] overflow-hidden border-b border-border/70 bg-background">
                <Image
                  src={c.photo}
                  alt={c.publicName}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />
                <div className={cn("absolute left-3 top-3 rounded-full border px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em]", TIER_BADGE[c.medal])}>
                  {c.resultLabel[lang]}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-300">{t("champions.cardLabel")}</p>
                  <h3 className="mt-1 font-display text-3xl uppercase leading-[0.92] tracking-[0.01em] text-white">{c.publicName}</h3>
                </div>
              </div>
              <div className="space-y-2 p-4">
                <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-primary">{c.program}</p>
                <p className="text-sm leading-relaxed text-muted">{c.event}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
