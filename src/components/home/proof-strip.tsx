"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView, useReducedMotion } from "motion/react";
import { BadgeCheck, MapPin, Users, Dumbbell } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SITE } from "@/content/site";
import { COACHES } from "@/content/coaches";
import { SectionHeading } from "@/components/shared/section-heading";

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [display, setDisplay] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (!inView || done.current) return;
    if (reduceMotion) {
      done.current = true;
      return;
    }
    done.current = true;
    const duration = 900;
    let start: number | null = null;
    let raf = 0;
    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, reduceMotion, value]);

  const shown = reduceMotion ? value : display;
  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

export function ProofStrip() {
  const { lang, t } = useLang();

  const stats = [
    {
      icon: Dumbbell,
      value: SITE.stats.programs as number | null,
      suffix: "",
      label: lang === "id" ? "Program Aktif" : "Active Programs",
      note: lang === "id" ? "Striking, grappling, fitness" : "Striking, grappling, fitness",
    },
    {
      icon: Users,
      value: SITE.stats.coaches as number | null,
      suffix: "",
      label: lang === "id" ? "Pelatih" : "Coaches",
      note: lang === "id" ? "Tim pelatih di lapangan" : "On-the-floor coaching team",
    },
    {
      icon: BadgeCheck,
      value: null as number | null,
      suffix: "",
      label: lang === "id" ? "Pelatih Berpengalaman" : "Experienced Coaches",
      note: lang === "id" ? "Pengalaman melatih di lapangan" : "Real on-the-mat coaching experience",
      display: "PRO",
    },
    {
      icon: MapPin,
      value: null as number | null,
      suffix: "",
      label: lang === "id" ? "Lokasi" : "Location",
      note: lang === "id" ? "Jl. Kavling DPR II, Sidoarjo" : "Jl. Kavling DPR II, Sidoarjo",
      display: "SDA",
    },
  ];

  return (
    <section className="border-b border-border bg-background py-20 md:py-28" id="proof">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <SectionHeading
            eyebrow={lang === "id" ? "Bukti Nyata" : "Real Proof"}
            title={lang === "id" ? "Gym nyata. Pelatih nyata." : "Real gym. Real coaches."}
            subtitle={
              lang === "id"
                ? "Tanpa klaim kosong. Yang kamu lihat di sini adalah program, pelatih, dan lokasi yang bisa kamu cek langsung."
                : "No empty claims. What you see here are programs, coaches, and a location you can verify yourself."
            }
          />
          <p className="max-w-xl text-sm leading-relaxed text-muted lg:justify-self-end">
            {lang === "id"
              ? "Black Ant Academy dibangun dari latihan yang konsisten, teknik yang benar, dan komunitas yang saling dorong. Mulai dari level pemula."
              : "Black Ant Academy is built on consistent training, proper technique, and a community that pushes each other. Beginner-friendly from day one."}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            const display = "display" in stat ? stat.display : undefined;
            return (
              <div key={stat.label} className="bg-surface p-5 md:p-7">
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <div className="mt-4 font-display text-4xl uppercase leading-none tracking-[0.02em] text-foreground md:text-5xl">
                  {stat.value !== null ? (
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  ) : (
                    <span className="text-3xl md:text-4xl">{display ?? stat.label}</span>
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold text-foreground">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {stat.note}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <div className="flex items-end justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
                {t("coaches.title")}
              </p>
              <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.02em] text-foreground sm:text-3xl">
                {lang === "id" ? "Kenalan dengan pelatih" : "Meet the coaches"}
              </h3>
            </div>
            <Link
              href="/about"
              className="hidden min-h-11 items-center text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary sm:inline-flex"
            >
              {lang === "id" ? "Lihat profil lengkap" : "View full profiles"}
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {COACHES.map((coach) => (
              <article
                key={coach.slug}
                className="group overflow-hidden rounded-md border border-border bg-surface transition-colors hover:border-primary/35"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
                  <Image
                    src={coach.photo}
                    alt={coach.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover object-top grayscale-[20%] transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                      {coach.role[lang]}
                    </p>
                    <h4 className="mt-1 font-display text-xl uppercase tracking-[0.02em] text-white">
                      {coach.name}
                    </h4>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs leading-relaxed text-muted">
                    {coach.specialties.join(" • ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
