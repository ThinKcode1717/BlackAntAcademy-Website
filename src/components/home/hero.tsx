"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { buildWaLink } from "@/lib/wa";
import { SITE } from "@/content/site";

export function Hero() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();

  const waMessage =
    lang === "id"
      ? "Halo Admin Black Ant Academy, saya ingin konsultasi program latihan yang cocok untuk saya."
      : "Hi Black Ant Academy admin, I'd like to consult about which training program fits me.";

  const reveal = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
            delay,
          },
        };

  return (
    <section
      id="hero"
      className="relative isolate -mt-20 flex min-h-[92svh] items-end overflow-hidden bg-[#0A0A0B] pt-28 md:-mt-24 md:min-h-[96svh] md:pt-36"
      aria-label="Hero"
    >
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero.jpg"
          alt="Latihan Black Ant Academy di Sidoarjo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
      </div>

      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/72 to-[#0A0A0B]/28"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A0A0B]/88 via-[#0A0A0B]/45 to-[#0A0A0B]/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.18] mix-blend-soft-light"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(245,245,244,0.55) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-4 pb-14 sm:px-6 md:pb-20 lg:px-8">
        <div className="max-w-4xl">
          <motion.p
            {...reveal(0.05)}
            className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-primary sm:text-xs"
          >
            <span className="inline-block h-px w-10 bg-primary" aria-hidden="true" />
            <span>Train Like A Colony</span>
          </motion.p>

          <motion.p
            {...reveal(0.12)}
            className="mt-6 font-display text-[clamp(2.8rem,9vw,7.5rem)] uppercase leading-[0.88] tracking-[0.01em] text-white"
          >
            {t("hero.title")}
          </motion.p>

          <motion.p
            {...reveal(0.22)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg md:text-xl"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            {...reveal(0.32)}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href={buildWaLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t("action.consultWA")}</span>
            </a>
            <Link
              href="/programs"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
            >
              <span>{t("action.learnMore")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            {...reveal(0.42)}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-300 sm:text-xs"
          >
            <span>Sidoarjo</span>
            <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
            <span>{SITE.stats.programs} Programs</span>
            <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
            <span>
              {lang === "id" ? "Pelatih Berpengalaman" : "Experienced Coaches"}
            </span>
          </motion.div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute right-4 top-28 hidden select-none md:right-8 md:top-32 md:block"
        aria-hidden="true"
      >
        <p className="font-display text-[8rem] leading-none tracking-[0.02em] text-white/[0.035] lg:text-[11rem]">
          BA
        </p>
      </div>
    </section>
  );
}
