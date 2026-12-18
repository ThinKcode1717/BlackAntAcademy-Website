"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import type { Program } from "@/content/types";

type ProgramCardProps = {
  program: Program;
};

export function ProgramCard({ program }: ProgramCardProps) {
  const { lang, t } = useLang();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-background transition-colors hover:border-primary/40">
      <Link
        href={`/programs/${program.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-surface-elevated"
        aria-label={program.name[lang]}
      >
        <Image
          src={program.image}
          alt={program.name[lang]}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/85 via-[#0A0A0B]/10 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute left-4 top-4">
          <span className="inline-flex rounded-sm border border-primary/30 bg-[#0A0A0B]/65 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-primary backdrop-blur-sm">
            {t(`programs.category.${program.category}`)}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="font-display text-2xl uppercase leading-none tracking-[0.02em] text-white sm:text-3xl">
            {program.name[lang]}
          </p>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-muted">
          {program.shortDesc[lang]}
        </p>

        <div className="mt-4 border-t border-border/70 pt-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
            {t("programs.levels")}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {program.level.map((lvl) => (
              <span
                key={lvl}
                className="inline-flex rounded-sm border border-border bg-surface px-2.5 py-1 text-[10px] font-semibold tracking-wide text-foreground/80"
              >
                {lvl}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-1">
          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>{t("programs.viewProgram")}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
