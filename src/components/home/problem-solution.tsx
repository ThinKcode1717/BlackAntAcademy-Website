"use client";

import { Check, X } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SectionHeading } from "@/components/shared/section-heading";

const ITEMS = [1, 2, 3] as const;

export function ProblemSolution() {
  const { t } = useLang();

  return (
    <section
      className="border-b border-border bg-surface py-20 md:py-28"
      id="problem-solution"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("about.corePhilosophy")}
          title={t("problem.title")}
          subtitle={t("problem.subtitle")}
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="rounded-md border border-border bg-background p-7 md:p-9">
            <div className="flex items-center gap-3 border-b border-border pb-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-red-900/40 bg-red-950/30 text-red-400">
                <X className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl uppercase tracking-[0.03em] text-foreground sm:text-3xl">
                {t("home.commercialGym")}
              </h3>
            </div>

            <ul className="mt-7 space-y-6">
              {ITEMS.map((num) => (
                <li key={num} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-red-900/40 bg-red-950/20 text-[11px] font-bold text-red-400">
                    0{num}
                  </span>
                  <div>
                    <p className="text-base font-bold text-foreground">
                      {t(`problem.item${num}.title`)}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {t(`problem.item${num}.desc`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-md border border-primary/25 bg-background p-7 md:p-9">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="flex items-center gap-3 border-b border-border pb-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-primary/40 bg-primary-muted/40 text-primary">
                <Check className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl uppercase tracking-[0.03em] text-foreground sm:text-3xl">
                {t("solution.title")}
              </h3>
            </div>

            <ul className="mt-7 space-y-6">
              {ITEMS.map((num) => (
                <li key={num} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-primary/35 bg-primary-muted/40 text-primary">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-base font-bold text-foreground">
                      {t(`solution.item${num}.title`)}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {t(`solution.item${num}.desc`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
