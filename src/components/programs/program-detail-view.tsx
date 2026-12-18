"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  MessageCircle,
  User,
} from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { PROGRAMS } from "@/content/programs";
import { COACHES } from "@/content/coaches";
import { SCHEDULE } from "@/content/schedule";
import { buildWaLink } from "@/lib/wa";
import { cn } from "@/lib/utils";

type ProgramDetailViewProps = {
  slug: string;
};

type Benefit = { id: string; en: string };

const BENEFITS: Record<string, Benefit[]> = {
  "muay-thai": [
    {
      id: "Teknik striking dengan tangan, siku, lutut, dan kaki",
      en: "Striking techniques using hands, elbows, knees, and legs",
    },
    {
      id: "Drill teknik, pad work, dan conditioning",
      en: "Technique drills, pad work, and conditioning",
    },
    {
      id: "Pilihan level dari pemula sampai atlet",
      en: "Level options from beginner to athlete",
    },
  ],
  "boxing-kickboxing": [
    {
      id: "Kombinasi teknik tinju dan tendangan",
      en: "Combination of boxing and kicking techniques",
    },
    {
      id: "Fokus pada footwork, koordinasi, dan stamina",
      en: "Focus on footwork, coordination, and stamina",
    },
    { id: "Kelas untuk semua level", en: "Classes for all levels" },
  ],
  mma: [
    {
      id: "Integrasi striking, grappling, dan ground game",
      en: "Integration of striking, grappling, and ground game",
    },
    {
      id: "Latihan transisi posisi dan kontrol",
      en: "Training for position transitions and control",
    },
    {
      id: "Untuk level menengah hingga atlet",
      en: "For intermediate to athlete levels",
    },
  ],
  "bjj-grappling": [
    {
      id: "Teknik grappling, kontrol posisi, dan submission",
      en: "Grappling techniques, positional control, and submissions",
    },
    {
      id: "Latihan leverage dan strategi ground game",
      en: "Training in leverage and ground-game strategy",
    },
    { id: "Untuk pemula dan menengah", en: "For beginner and intermediate levels" },
  ],
  "wushu-sanda": [
    {
      id: "Teknik pukulan, tendangan, dan takedown Sanda",
      en: "Sanda punches, kicks, and takedown techniques",
    },
    {
      id: "Latihan akurasi, kecepatan, dan timing",
      en: "Training for accuracy, speed, and timing",
    },
    {
      id: "Tersedia untuk semua level dan kompetisi",
      en: "Available for all levels and competition",
    },
  ],
  "functional-training": [
    {
      id: "Circuit training dengan bodyweight dan alat",
      en: "Circuit training with bodyweight and equipment",
    },
    {
      id: "Fokus core, mobilitas, dan conditioning",
      en: "Focus on core, mobility, and conditioning",
    },
    { id: "Kelas untuk semua level", en: "Classes for all levels" },
  ],
};

const DEFAULT_BENEFITS: Benefit[] = [
  {
    id: "Latihan dipandu pelatih berpengalaman",
    en: "Training guided by experienced coaches",
  },
  { id: "Materi teknik yang terstruktur", en: "Structured technical curriculum" },
  {
    id: "Pilihan level sesuai kemampuan",
    en: "Level options based on your ability",
  },
];

function getBenefits(slug: string): Benefit[] {
  return BENEFITS[slug] ?? DEFAULT_BENEFITS;
}

export function ProgramDetailView({ slug }: ProgramDetailViewProps) {
  const { lang, t } = useLang();
  const program = PROGRAMS.find((item) => item.slug === slug);

  if (!program) {
    return (
      <section className="bg-background py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="font-display text-4xl uppercase tracking-[0.02em] text-foreground">
            {t("program.notFound")}
          </h1>
          <p className="mt-4 text-muted">{t("program.notFoundDesc")}</p>
          <Link
            href="/programs"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t("program.backToPrograms")}</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedCoaches = COACHES.filter((coach) =>
    program.relatedCoaches.includes(coach.slug),
  );
  const relatedSchedule = SCHEDULE.filter(
    (item) => item.programSlug === program.slug,
  );
  const benefits = getBenefits(program.slug);

  const waMessage =
    lang === "id"
      ? `Halo Admin Black Ant Academy, saya ingin konsultasi tentang program ${program.name.id}.`
      : `Hello Black Ant Academy, I would like to consult about the ${program.name.en} program.`;

  return (
    <>
      <section className="border-b border-border bg-background py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/programs"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t("nav.programs")}</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <div className="relative overflow-hidden rounded-md border border-border bg-surface-elevated">
              <div className="relative aspect-[4/3]">
                <Image
                  src={program.image}
                  alt={program.name[lang]}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="absolute left-4 top-4">
                <span className="inline-flex rounded-sm border border-primary/30 bg-[#0A0A0B]/65 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-primary backdrop-blur-sm">
                  {t(`programs.category.${program.category}`)}
                </span>
              </div>
            </div>

            <div>
              <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">
                <span className="inline-block h-px w-8 bg-primary/80" aria-hidden="true" />
                <span>{t("programs.trainingDisciplines")}</span>
              </p>
              <h1 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-5xl lg:text-6xl">
                {program.name[lang]}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {program.fullDesc[lang]}
              </p>

              <div className="mt-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                  {t("program.classBenefits")}
                </p>
                <ul className="mt-4 space-y-3">
                  {benefits.map((benefit) => (
                    <li
                      key={benefit.en}
                      className="flex items-start gap-3 text-sm text-foreground/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{benefit[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                  {t("programs.levels")}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {program.level.map((lvl) => (
                    <span
                      key={lvl}
                      className="inline-flex rounded-sm border border-border bg-surface px-3 py-1.5 text-[11px] font-semibold tracking-wide text-foreground/85"
                    >
                      {lvl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWaLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t("action.consultWA")}</span>
                </a>
                <Link
                  href="/schedule"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>{t("program.checkSchedule")}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">
              <span className="inline-block h-px w-8 bg-primary/80" aria-hidden="true" />
              <span>{t("program.certifiedInstructors")}</span>
            </p>
            <h2 className="mt-4 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl md:text-5xl">
              {t("program.meetCoachesFor")} {program.name[lang]}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              {t("program.coachesDesc")}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {relatedCoaches.map((coach) => (
              <article
                key={coach.slug}
                className="flex flex-col gap-5 rounded-md border border-border bg-background p-5 sm:flex-row"
              >
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-md border border-border bg-surface-elevated">
                  <Image
                    src={coach.photo}
                    alt={coach.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                    {coach.role[lang]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl uppercase leading-none tracking-[0.02em] text-foreground">
                    {coach.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {coach.bio[lang]}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {coach.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="inline-flex rounded-sm border border-border bg-surface px-2 py-1 text-[10px] font-semibold tracking-wide text-foreground/80"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">
                <span className="inline-block h-px w-8 bg-primary/80" aria-hidden="true" />
                <span>{t("nav.schedule")}</span>
              </p>
              <h2 className="mt-4 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl">
                {t("schedule.title")}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {t("schedule.subtitle")}
              </p>
            </div>
            <Link
              href="/schedule"
              className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold uppercase tracking-wide text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:self-end"
            >
              <span>{t("action.viewSchedule")}</span>
              <Calendar className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {relatedSchedule.length > 0 ? (
            <div className="mt-8 overflow-hidden rounded-md border border-border">
              <div className="hidden md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-border bg-surface">
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        {t("schedule.filterDay")}
                      </th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        {lang === "id" ? "Jam" : "Time"}
                      </th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        {lang === "id" ? "Kelas" : "Class"}
                      </th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        {lang === "id" ? "Pelatih" : "Coach"}
                      </th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        {lang === "id" ? "Level" : "Level"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {relatedSchedule.map((item, index) => {
                      const coach = COACHES.find((c) => c.slug === item.coachSlug);
                      return (
                        <tr
                          key={`${item.day}-${item.time}-${index}`}
                          className={cn(
                            "border-b border-border last:border-b-0",
                            index % 2 === 0 ? "bg-background" : "bg-surface/40",
                          )}
                        >
                          <td className="px-4 py-4 text-sm font-semibold text-foreground">
                            {t(`day.${item.day}`)}
                          </td>
                          <td className="px-4 py-4 text-sm text-muted">
                            <span className="inline-flex items-center gap-2">
                              <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                              {item.time}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-sm font-semibold text-foreground">
                            {program.name[lang]}
                          </td>
                          <td className="px-4 py-4 text-sm text-muted">
                            <span className="inline-flex items-center gap-2">
                              <User className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                              {coach?.name ?? item.coachSlug}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-sm text-muted">{item.level}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-border md:hidden">
                {relatedSchedule.map((item, index) => {
                  const coach = COACHES.find((c) => c.slug === item.coachSlug);
                  return (
                    <div
                      key={`${item.day}-${item.time}-${index}`}
                      className="bg-background p-4"
                    >
                      <p className="text-sm font-bold text-foreground">
                        {t(`day.${item.day}`)} · {item.time}
                      </p>
                      <p className="mt-2 text-sm text-muted">{program.name[lang]}</p>
                      <p className="mt-1 text-sm text-muted">
                        {coach?.name ?? item.coachSlug} · {item.level}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-md border border-border bg-surface p-6">
              <p className="text-sm text-muted">{t("schedule.notAvailable")}</p>
            </div>
          )}

          <div className="mt-8">
            <a
              href={buildWaLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
