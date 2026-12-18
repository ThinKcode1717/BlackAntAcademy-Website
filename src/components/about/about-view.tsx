"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Shield, Target, Users } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { COACHES } from "@/content/coaches";
import { SITE } from "@/content/site";
import { MEDIA } from "@/content/media";
import { buildWaLink } from "@/lib/wa";

const VALUES = [
  {
    icon: Shield,
    title: { id: "Disiplin yang Konsisten", en: "Consistent Discipline" },
    desc: {
      id: "Kami percaya progres lahir dari kebiasaan kecil yang diulang. Setiap sesi dibangun di atas teknik, struktur, dan komitmen.",
      en: "We believe progress comes from small habits repeated. Every session is built on technique, structure, and commitment.",
    },
  },
  {
    icon: Users,
    title: { id: "Koloni yang Saling Jaga", en: "A Colony That Has Your Back" },
    desc: {
      id: "Latihan bukan soal siapa paling kuat sendirian. Di sini, pemula dan atlet saling menyemangati dalam lingkungan yang suportif.",
      en: "Training is not about who is strongest alone. Here, beginners and athletes push each other in a supportive environment.",
    },
  },
  {
    icon: Target,
    title: { id: "Teknik yang Bertujuan", en: "Purposeful Technique" },
    desc: {
      id: "Setiap gerakan punya alasan. Kami mengajarkan fondasi yang aman, jelas, dan bisa berkembang sesuai tujuan latihanmu.",
      en: "Every movement has a reason. We teach foundations that are safe, clear, and can grow with your training goals.",
    },
  },
] as const;

export function AboutView() {
  const { lang, t } = useLang();
  const founders = COACHES.slice(0, 2);

  const consultMessage =
    lang === "id"
      ? `Halo Admin ${SITE.name}, saya ingin tahu lebih lanjut tentang kelas dan cara mulai latihan.`
      : `Hello ${SITE.name} admin, I'd like to learn more about classes and how to start training.`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-[#0A0A0B] py-20 md:py-28">
        <div className="absolute inset-0">
          <Image
            src={MEDIA.hero}
            alt="Latihan di Black Ant Academy Sidoarjo"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/82 to-[#0A0A0B]/45" aria-hidden="true" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-primary sm:text-xs">
            <span className="inline-block h-px w-10 bg-primary" aria-hidden="true" />
            <span>{t("about.behindColony")}</span>
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl uppercase leading-[0.88] tracking-[0.01em] text-white sm:text-6xl lg:text-7xl">
            {lang === "id" ? (
              <>
                Koloni yang
                <span className="block text-primary">Mengingat.</span>
              </>
            ) : (
              <>
                A Colony That
                <span className="block text-primary">Remembers.</span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {lang === "id"
              ? "Black Ant Academy lahir di Sidoarjo dari keyakinan sederhana: kekuatan bukan soal ukuran, tapi disiplin yang dibangun bersama. Kami melatih tubuh, teknik, dan mental dalam satu koloni."
              : "Black Ant Academy was born in Sidoarjo from a simple belief: strength is not about size, but discipline built together. We train body, technique, and mindset as one colony."}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div className="relative overflow-hidden rounded-md border border-border bg-surface-elevated">
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={MEDIA.programs.mma}
                alt={lang === "id" ? "Sesi latihan di Black Ant Academy" : "Training session at Black Ant Academy"}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/45 to-transparent" aria-hidden="true" />
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={t("about.ourJourney")}
              title={t("about.headline")}
              titleAs="h2"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                {lang === "id"
                  ? "Didirikan oleh Coach Gunawan Sutrisno Putra bersama Coach Umi Khilmi, Black Ant Academy membawa semangat semut hitam: kecil, tapi kuat karena bergerak bersama. Nama itu bukan sekadar identitas — ia adalah cara kami berlatih."
                  : "Founded by Coach Gunawan Sutrisno Putra and Coach Umi Khilmi, Black Ant Academy carries the spirit of the black ant: small, yet strong because it moves together. The name is not just an identity — it is how we train."}
              </p>
              <p>
                {lang === "id"
                  ? "Kami melihat banyak orang ingin belajar bela diri, tapi ragu memulai karena takut suasananya terlalu keras atau intimidatif. Di Black Ant, teknik diajarkan bertahap, aman, dan masuk akal — dari pemula yang baru pertama kali masuk matras sampai atlet yang ingin mengasah performa."
                  : "We saw many people wanting to learn martial arts but hesitating because they feared an overly harsh or intimidating atmosphere. At Black Ant, techniques are taught step by step — safe, logical, and clear — from first-timers on the mat to athletes sharpening performance."}
              </p>
              <p>
                {lang === "id"
                  ? "Setiap kelas adalah ruang untuk mengingat: mengingat tujuan, mengingat progres kecil, dan mengingat bahwa disiplin yang konsisten selalu membawa kita lebih jauh. Itulah makna “Koloni yang Mengingat”."
                  : "Every class is a space to remember: to remember your goal, your small progress, and the fact that consistent discipline always takes you further. That is the meaning of “A Colony That Remembers”."}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/coaches"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>{t("nav.coaches")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWaLink(consultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t("action.consultWA")}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values / Philosophy */}
      <section className="border-b border-border bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("about.ourCreed")}
            title={t("about.corePhilosophy")}
            subtitle={
              lang === "id"
                ? "Filosofi latihan kami sederhana: hadir, belajar dengan benar, dan bertumbuh bersama koloni."
                : "Our training philosophy is simple: show up, learn it right, and grow with the colony."
            }
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <article
                  key={value.title.en}
                  className="rounded-md border border-border bg-background p-6 sm:p-7"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-primary/20 bg-primary-muted/30 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl uppercase leading-tight tracking-[0.02em] text-foreground sm:text-2xl">
                    {value.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {value.desc[lang]}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founders / coach preview */}
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={t("about.leadership")}
              title={t("about.meetFounders")}
              subtitle={
                lang === "id"
                  ? "Berlatih di bawah bimbingan praktisi yang peduli pada teknik, keamanan, dan progres setiap member."
                  : "Train under practitioners who care about technique, safety, and every member's progress."
              }
            />
            <Link
              href="/coaches"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>{lang === "id" ? "Lihat semua pelatih" : "View all coaches"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {founders.map((coach) => (
              <article
                key={coach.slug}
                className="flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface sm:flex-row"
              >
                <div className="relative aspect-[4/3] w-full shrink-0 bg-surface-elevated sm:aspect-auto sm:w-2/5">
                  <Image
                    src={coach.photo}
                    alt={coach.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                    {coach.role[lang]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl uppercase leading-tight tracking-[0.02em] text-foreground">
                    {coach.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {coach.bio[lang]}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {coach.specialties.slice(0, 3).map((specialty) => (
                      <span
                        key={specialty}
                        className="inline-flex rounded-sm border border-border bg-background px-2.5 py-1 text-[10px] font-semibold tracking-wide text-foreground/80"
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

      {/* CTA */}
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
            {lang === "id" ? "Mulai dari sini" : "Start here"}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl md:text-5xl">
            {t("about.readyMeet")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted">
            {t("about.readyMeetDesc")}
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
              href="/trial"
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>{t("action.tryFree")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
