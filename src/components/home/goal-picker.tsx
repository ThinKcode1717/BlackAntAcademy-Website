"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Dumbbell,
  Flame,
  MessageCircle,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { PROGRAMS } from "@/content/programs";
import { buildWaLink } from "@/lib/wa";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";

type GoalKey = "fitness" | "selfDefense" | "competition" | "confidence";

const GOALS: {
  key: GoalKey;
  icon: typeof Dumbbell;
  programSlugs: string[];
}[] = [
  { key: "fitness", icon: Dumbbell, programSlugs: ["functional-training", "muay-thai"] },
  { key: "selfDefense", icon: ShieldCheck, programSlugs: ["muay-thai", "bjj-grappling"] },
  { key: "competition", icon: Trophy, programSlugs: ["mma", "wushu-sanda"] },
  { key: "confidence", icon: Flame, programSlugs: ["boxing-kickboxing", "functional-training"] },
];

export function GoalPicker() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<GoalKey>("fitness");

  const active = GOALS.find((g) => g.key === selected) ?? GOALS[0];
  const recommended = active.programSlugs
    .map((slug) => PROGRAMS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const goalLabel = t(`goal.option.${active.key}`);
  const waMessage =
    lang === "id"
      ? `Halo Admin Black Ant Academy, tujuan latihan saya: ${goalLabel}. Saya ingin konsultasi program yang cocok.`
      : `Hi Black Ant Academy admin, my training goal is: ${goalLabel}. I'd like to consult about the right program.`;

  return (
    <section className="border-b border-border bg-background py-20 md:py-28" id="goal-picker">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "id" ? "Pilih Jalurmu" : "Choose Your Path"}
          title={t("goal.title")}
          subtitle={t("goal.subtitle")}
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {GOALS.map((goal) => {
            const Icon = goal.icon;
            const isActive = goal.key === selected;
            return (
              <button
                key={goal.key}
                type="button"
                onClick={() => setSelected(goal.key)}
                aria-pressed={isActive}
                className={cn(
                  "group relative flex min-h-11 items-start gap-4 rounded-md border p-5 text-left transition-all",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "border-primary bg-primary-muted/30 shadow-[0_0_0_1px_rgba(227,27,35,0.25)]"
                    : "border-border bg-surface hover:border-primary/40 hover:bg-surface-elevated",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-colors",
                    isActive
                      ? "border-primary/50 bg-primary text-white"
                      : "border-border bg-surface-elevated text-primary group-hover:border-primary/40",
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block text-base font-bold tracking-wide",
                      isActive ? "text-foreground" : "text-foreground/90",
                    )}
                  >
                    {t(`goal.option.${goal.key}`)}
                  </span>
                  <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {isActive
                      ? lang === "id"
                        ? "Dipilih"
                        : "Selected"
                      : lang === "id"
                        ? "Pilih"
                        : "Select"}
                  </span>
                </span>
                <span
                  className={cn(
                    "absolute right-4 top-4 h-2.5 w-2.5 rounded-full border transition-colors",
                    isActive ? "border-primary bg-primary" : "border-border bg-transparent",
                  )}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <motion.div
          key={active.key}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
          }}
          className="mt-8 grid grid-cols-1 gap-0 overflow-hidden rounded-md border border-border bg-surface lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="border-b border-border p-6 md:p-8 lg:border-b-0 lg:border-r">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
              {t("goal.recommendation")}
            </p>
            <h3 className="mt-3 font-display text-3xl uppercase leading-none tracking-[0.02em] text-foreground sm:text-4xl">
              {goalLabel}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              {t(`goal.recommendation.${active.key}`)}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWaLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t("action.consultWA")}</span>
              </a>
              <Link
                href="/schedule"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-transparent px-6 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary/50 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>{t("action.viewSchedule")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="bg-surface-elevated/40 p-6 md:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-muted">
              {lang === "id" ? "Program yang direkomendasikan" : "Recommended programs"}
            </p>
            <ul className="mt-5 space-y-4">
              {recommended.map((program, index) => (
                <li key={program.slug} className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-primary/30 bg-primary-muted/40 font-display text-sm text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <Link
                      href={`/programs/${program.slug}`}
                      className="group inline-flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>{program.name[lang]}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {program.shortDesc[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
