"use client";

import { useMemo } from "react";
import { CalendarDays, Clock, MessageCircle, User } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SCHEDULE } from "@/content/schedule";
import { PROGRAMS } from "@/content/programs";
import { COACHES } from "@/content/coaches";
import { SectionHeading } from "@/components/shared/section-heading";
import { buildWaLink } from "@/lib/wa";
import { cn } from "@/lib/utils";
import type { ScheduleDay } from "@/content/types";

const DAY_ORDER: ScheduleDay[] = [
  "senin",
  "selasa",
  "rabu",
  "kamis",
  "jumat",
  "sabtu",
  "minggu",
];

export function ScheduleBrowser() {
  const { t, lang } = useLang();

  const days = useMemo(() => {
    const present = new Set(SCHEDULE.map((item) => item.day));
    return DAY_ORDER.filter((day) => present.has(day));
  }, []);

  const slots = useMemo(
    () => Array.from(new Set(SCHEDULE.map((item) => item.time))).sort(),
    [],
  );

  const waMessage =
    lang === "id"
      ? "Halo Admin Black Ant Academy, saya ingin konfirmasi jadwal kelas terbaru."
      : "Hello Black Ant Academy, I would like to confirm the latest class schedule.";

  return (
    <>
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("nav.schedule")}
            title={t("schedule.title")}
            subtitle={t("schedule.subtitle")}
            titleAs="h1"
          />

          {/* Weekly calendar — all days and all programs at once */}
          <div className="mt-10 overflow-hidden rounded-md border border-border bg-surface">
            <div className="flex items-center justify-between gap-4 border-b border-border bg-surface-elevated px-4 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-primary/40 bg-primary-muted/50">
                  <CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                    {lang === "id" ? "Kalender Mingguan" : "Weekly Calendar"}
                  </p>
                  <h2 className="font-display text-2xl uppercase leading-none tracking-[0.02em] text-foreground sm:text-3xl">
                    {lang === "id" ? "Semua Jadwal Kelas" : "All Class Schedule"}
                  </h2>
                </div>
              </div>
              <p className="hidden text-xs text-muted sm:block">
                {lang === "id"
                  ? "Geser ke samping untuk lihat semua hari"
                  : "Scroll sideways to see all days"}
              </p>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[1040px]">
                {/* header */}
                <div className="grid grid-cols-[120px_repeat(7,minmax(130px,1fr))] border-b border-border bg-surface/60">
                  <div className="px-3 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    {lang === "id" ? "Jam" : "Time"}
                  </div>
                  {days.map((day) => (
                    <div key={day} className="border-l border-border px-3 py-3 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-foreground">
                      {t(`day.${day}`)}
                    </div>
                  ))}
                </div>

                {/* rows */}
                {slots.map((slot, slotIndex) => (
                  <div
                    key={slot}
                    className={cn(
                      "grid grid-cols-[120px_repeat(7,minmax(130px,1fr))] border-b border-border last:border-b-0",
                      slotIndex % 2 === 0 ? "bg-background" : "bg-surface/30",
                    )}
                  >
                    <div className="flex items-center gap-2 border-r border-border px-3 py-4">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="text-xs font-bold text-foreground">{slot}</span>
                    </div>

                    {days.map((day) => {
                      const items = SCHEDULE.filter(
                        (item) => item.day === day && item.time === slot,
                      );
                      return (
                        <div key={`${day}-${slot}`} className="min-h-[108px] border-l border-border p-2">
                          {items.length > 0 ? (
                            <div className="space-y-2">
                              {items.map((item, i) => {
                                const program = PROGRAMS.find((p) => p.slug === item.programSlug);
                                const coach = COACHES.find((c) => c.slug === item.coachSlug);
                                return (
                                  <article
                                    key={`${item.programSlug}-${i}`}
                                    className="rounded-sm border border-border bg-surface p-2"
                                    title={`${coach?.name ?? item.coachSlug} • ${item.level}`}
                                  >
                                    <p className="text-[10px] font-black uppercase leading-tight tracking-[0.06em] text-primary">
                                      {program?.name[lang] ?? item.programSlug}
                                    </p>
                                    <p className="mt-1 line-clamp-2 text-[11px] font-semibold leading-tight text-foreground">
                                      {item.level}
                                    </p>
                                    <p className="mt-1 flex items-center gap-1 text-[9px] leading-tight text-muted">
                                      <User className="h-3 w-3 shrink-0 text-primary/70" aria-hidden="true" />
                                      <span className="truncate">{coach?.name ?? item.coachSlug}</span>
                                    </p>
                                  </article>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="flex h-full min-h-[92px] items-center justify-center text-[10px] text-muted/50">
                              —
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            {lang === "id"
              ? "Jadwal bisa berubah. Konfirmasi kelas terbaru lewat WhatsApp sebelum datang."
              : "Schedule may change. Confirm the latest class via WhatsApp before coming."}
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">{t("contact.title")}</p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl">
            {t("schedule.waConfirm")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted">{t("contact.subtitle")}</p>
          <div className="mt-8 flex justify-center">
            <a href={buildWaLink(waMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t("action.chatAdmin")}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
