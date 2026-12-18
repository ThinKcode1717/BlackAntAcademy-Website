"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { PROGRAMS } from "@/content/programs";
import { ProgramCard } from "@/components/shared/program-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { buildWaLink } from "@/lib/wa";
import { cn } from "@/lib/utils";
import type { ProgramCategory } from "@/content/types";

type FilterValue = "all" | ProgramCategory;

const FILTERS: FilterValue[] = ["all", "striking", "grappling", "fitness"];

export function ProgramsBrowser() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered =
    filter === "all"
      ? PROGRAMS
      : PROGRAMS.filter((program) => program.category === filter);

  const consultMessage =
    lang === "id"
      ? "Halo Admin Black Ant Academy, saya ingin konsultasi mengenai program latihan yang cocok untuk saya."
      : "Hello Black Ant Academy, I would like to consult about which training program fits me best.";

  return (
    <>
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("nav.programs")}
            title={t("programs.trainingDisciplines")}
            subtitle={t("programs.subtitle")}
            titleAs="h1"
          />

          <div
            className="mt-10 flex flex-wrap gap-3"
            role="group"
            aria-label={t("schedule.filterProgram")}
          >
            {FILTERS.map((value) => {
              const label =
                value === "all"
                  ? t("schedule.all")
                  : t(`programs.category.${value}`);
              const active = filter === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
            {t("action.consultWA")}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl md:text-5xl">
            {t("programs.notSureTitle")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted">
            {t("programs.notSureDesc")}
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href={buildWaLink(consultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t("action.consultWA")}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
