"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { COACHES } from "@/content/coaches";
import { SITE } from "@/content/site";
import { MEDIA } from "@/content/media";
import { buildWaLink } from "@/lib/wa";

export function CoachesGrid() {
  const { lang, t } = useLang();

  const consultMessage =
    lang === "id"
      ? `Halo Admin ${SITE.name}, saya ingin konsultasi dengan pelatih dan tanya program yang cocok.`
      : `Hello ${SITE.name} admin, I'd like to consult with a coach and ask about a suitable program.`;

  return (
    <>
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("nav.coaches")}
            title={t("coaches.title")}
            subtitle={t("coaches.subtitle")}
            titleAs="h1"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {COACHES.map((coach) => {
              const isPlaceholder = coach.photo === MEDIA.coaches.placeholder;
              return (
                <article
                  key={coach.slug}
                  className="flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface transition-colors hover:border-primary/30"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
                    <Image
                      src={coach.photo}
                      alt={
                        isPlaceholder
                          ? lang === "id"
                            ? `Foto ${coach.name} belum tersedia`
                            : `${coach.name} photo not yet available`
                          : coach.name
                      }
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className={isPlaceholder ? "object-contain p-10" : "object-cover"}
                    />
                    {!isPlaceholder ? (
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/55 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                    ) : null}
                    {isPlaceholder ? (
                      <span className="absolute left-4 top-4 inline-flex rounded-sm border border-border bg-background/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted backdrop-blur-sm">
                        {lang === "id" ? "Foto menyusul" : "Photo coming soon"}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                      {coach.role[lang]}
                    </p>
                    <h2 className="mt-2 font-display text-2xl uppercase leading-tight tracking-[0.02em] text-foreground">
                      {coach.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{coach.bio[lang]}</p>

                    <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-foreground/85">
                      <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span>
                        {coach.yearsExperience} {t("coaches.experience")}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        {lang === "id" ? "Spesialisasi" : "Specialties"}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {coach.specialties.map((specialty) => (
                          <span
                            key={specialty}
                            className="inline-flex rounded-sm border border-border bg-background px-2.5 py-1 text-[10px] font-semibold tracking-wide text-foreground/80"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>

                    {coach.certifications.length > 0 ? (
                      <div className="mt-4 border-t border-border/70 pt-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                          {t("coaches.certifications")}
                        </p>
                        <ul className="mt-2 space-y-2">
                          {coach.certifications.map((cert) => (
                            <li key={cert} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                              <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                              <span>{cert}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
            {lang === "id" ? "Latihan dengan arahan" : "Train with guidance"}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl md:text-5xl">
            {lang === "id" ? "Temukan pelatih yang pas untukmu" : "Find the right coach for you"}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted">
            {lang === "id"
              ? "Belum yakin mau mulai dari kelas mana? Chat admin, ceritakan tujuanmu, dan kami bantu arahkan program serta jadwal yang sesuai."
              : "Not sure which class to start with? Chat our admin, share your goal, and we'll help point you to the right program and schedule."}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={buildWaLink(consultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t("action.consultWA")}</span>
            </a>
            <Link
              href="/schedule"
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>{t("action.viewSchedule")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
