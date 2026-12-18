"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { buildWaLink } from "@/lib/wa";

export function ClosingCta() {
  const { lang, t } = useLang();

  const waMessage =
    lang === "id"
      ? "Halo Admin Black Ant Academy, saya ingin konsultasi dan tanya jadwal latihan yang cocok."
      : "Hi Black Ant Academy admin, I'd like to consult and ask about a suitable training schedule.";

  return (
    <section className="relative overflow-hidden bg-[#0A0A0B] py-20 md:py-28" id="closing-cta">
      <div className="absolute inset-0">
        <Image
          src="/images/mma.jpg"
          alt="Suasana latihan Black Ant Academy"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/82 to-[#0A0A0B]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-soft-light"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(245,245,244,0.55) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:px-8">
        <div>
          <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-primary sm:text-xs">
            <span className="inline-block h-px w-10 bg-primary" aria-hidden="true" />
            <span>{lang === "id" ? "Masuk Koloni" : "Join the Colony"}</span>
          </p>
          <h2 className="mt-6 font-display text-5xl uppercase leading-[0.88] tracking-[0.01em] text-white sm:text-6xl lg:text-7xl">
            Kecil bukan
            <span className="block text-primary">lemah.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {lang === "id"
              ? "Mulai dari langkah kecil. Datang, latihan, konsisten. Biarkan disiplin yang membangun versi terkuat dari dirimu."
              : "Start small. Show up, train, stay consistent. Let discipline build the strongest version of you."}
          </p>
        </div>

        <div className="lg:justify-self-end">
          <div className="max-w-md rounded-md border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-7">
            <p className="text-sm leading-relaxed text-zinc-300">
              {lang === "id"
                ? "Tanya admin untuk rekomendasi program, jadwal, dan cara mulai. Tidak perlu jago dulu untuk mulai."
                : "Ask our admin for program recommendations, schedule info, and how to start. You don't need to be good to begin."}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWaLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t("action.consultWA")}</span>
              </a>
              <Link
                href="/schedule"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/20 bg-transparent px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-white/45 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
              >
                <span>{t("action.viewSchedule")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-zinc-400">
              {lang === "id" ? "Atau " : "Or "}
              <Link
                href="/trial"
                className="font-semibold text-zinc-200 underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {lang === "id" ? "daftar kelas trial" : "register for a trial class"}
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
