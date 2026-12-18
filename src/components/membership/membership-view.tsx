"use client";

import { useState } from "react";
import { BadgePercent, Check, ChevronDown, HelpCircle, MessageCircle, Swords, Ticket } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { MEMBERSHIP_GROUPS, MEMBERSHIP_NOTES, VISIT_PLAN, type MembershipGroup } from "@/content/pricing";
import { FAQ } from "@/content/faq";
import { SITE } from "@/content/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { buildWaLink } from "@/lib/wa";
import { formatIDR, cn } from "@/lib/utils";
import type { Locale } from "@/content/types";

type GroupSlug = MembershipGroup["slug"];

function formatPlanPrice(price: number, lang: Locale): string {
  if (price <= 0) return lang === "id" ? "Gratis" : "Free";
  return formatIDR(price);
}

export function MembershipView() {
  const { t, lang } = useLang();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeGroup, setActiveGroup] = useState<GroupSlug>("umum");
  const group = MEMBERSHIP_GROUPS.find((g) => g.slug === activeGroup) ?? MEMBERSHIP_GROUPS[1];

  const consultMessage =
    lang === "id"
      ? `Halo Admin ${SITE.name}, saya ingin konsultasi mengenai paket membership yang cocok untuk saya.`
      : `Hello ${SITE.name} admin, I would like to consult about which membership plan fits me best.`;

  return (
    <>
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("nav.membership")}
            title={t("membership.title")}
            subtitle={t("membership.subtitle")}
            titleAs="h1"
          />

          {/* Tab control: Privat / Umum / Pelajar */}
          <div className="mt-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              {lang === "id" ? "Jenis Membership" : "Membership Type"}
            </p>
            <div className="mt-3 inline-flex flex-wrap gap-1 rounded-md border border-border bg-surface p-1" role="tablist" aria-label={lang === "id" ? "Jenis membership" : "Membership type"}>
              {MEMBERSHIP_GROUPS.map((g) => {
                const active = g.slug === activeGroup;
                return (
                  <button
                    key={g.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveGroup(g.slug)}
                    className={cn(
                      "min-h-11 rounded px-5 text-sm font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      active ? "bg-primary text-white" : "text-muted hover:text-foreground",
                    )}
                  >
                    {g.name[lang]}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-muted">{group.tagline[lang]}</p>
          </div>

          <div
            key={group.slug}
            className={cn(
              "mt-8 grid gap-6",
              group.plans.length === 3 ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1 md:grid-cols-2",
            )}
          >
            {group.plans.map((plan) => (
              <article
                key={plan.slug}
                className={cn(
                  "relative flex h-full flex-col rounded-md border p-6 sm:p-7",
                  plan.highlight
                    ? "border-primary bg-surface shadow-lg shadow-primary/10"
                    : "border-border bg-surface",
                )}
              >
                {plan.highlight ? (
                  <span className="absolute -top-3 left-6 inline-flex rounded-sm bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    {t("membership.popular")}
                  </span>
                ) : null}

                <div className="space-y-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                      {group.name[lang]}
                    </p>
                    <h2 className="mt-3 font-display text-2xl uppercase leading-none tracking-[0.02em] text-foreground sm:text-3xl">
                      {plan.name[lang]}
                    </h2>
                    <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="font-display text-4xl uppercase leading-none tracking-[0.02em] text-foreground sm:text-5xl">
                        {formatPlanPrice(plan.price, lang)}
                      </span>
                      <span className="text-sm font-medium text-muted">/ {plan.unit[lang]}</span>
                    </div>
                  </div>

                  <div className="border-t border-border pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      {t("membership.includes")}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {plan.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-foreground/90">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span className="leading-relaxed">{benefit[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={buildWaLink(
                      lang === "id"
                        ? `Halo Admin ${SITE.name}, saya tertarik dengan paket "${plan.name.id}". Mohon info pendaftaran dan jadwalnya.`
                        : `Hello ${SITE.name} admin, I am interested in the "${plan.name.en}" plan. Please share registration and schedule info.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      plan.highlight
                        ? "bg-primary text-white shadow-md shadow-primary/20 hover:bg-primary-hover"
                        : "border border-border bg-background text-foreground hover:border-primary/40 hover:text-primary",
                    )}
                  >
                    <span>{plan.ctaLabel[lang]}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-muted">{MEMBERSHIP_NOTES.confirm[lang]}</p>
        </div>
      </section>

      {/* Visit — own section, not a membership card */}
      <section className="border-b border-border bg-surface py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-md border border-primary/30 bg-background p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary-muted/50">
                <Ticket className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  {lang === "id" ? "Belum mau berlangganan?" : "Not ready to subscribe?"}
                </p>
                <h2 className="mt-2 font-display text-3xl uppercase leading-none text-foreground md:text-4xl">
                  {VISIT_PLAN.name[lang]} — {formatIDR(VISIT_PLAN.price)}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  {lang === "id"
                    ? "Datang dulu, coba kelasnya, lalu lihat paket mana yang paling cocok. Cocok buat yang mau kenalan dulu sebelum daftar."
                    : "Come by, try a class, then see which plan fits you best. Good for getting to know us before joining."}
                </p>
              </div>
            </div>
            <a
              href={buildWaLink(
                lang === "id"
                  ? `Halo Admin ${SITE.name}, saya mau tanya paket Visit ${formatIDR(VISIT_PLAN.price)}.`
                  : `Hello ${SITE.name} admin, I'd like to ask about the Visit package (${formatIDR(VISIT_PLAN.price)}).`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {VISIT_PLAN.ctaLabel[lang]}
            </a>
          </div>
        </div>
      </section>

      {/* Keterangan tambahan: diskon mahasiswa + biaya pendaftaran */}
      <section className="border-b border-border bg-background py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
            {lang === "id" ? "Keterangan" : "Notes"}
          </p>
          <h2 className="mt-3 font-display text-3xl uppercase leading-none text-foreground md:text-4xl">
            {lang === "id" ? "Info penting sebelum daftar" : "Good to know before joining"}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex items-start gap-4 rounded-md border border-border bg-surface p-5">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary-muted/50">
                <BadgePercent className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-foreground">
                  {lang === "id" ? "Diskon Mahasiswa" : "Student Discount"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{MEMBERSHIP_NOTES.studentDiscount[lang]}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-md border border-border bg-surface p-5">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary-muted/50">
                <Ticket className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-foreground">
                  {lang === "id" ? "Biaya Pendaftaran" : "Registration Fee"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{MEMBERSHIP_NOTES.registrationFee[lang]}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">
              <span className="inline-block h-px w-8 bg-primary/80" aria-hidden="true" />
              <span>{t("membership.faq")}</span>
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-5xl">
              {t("membership.faq")}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {t("membership.faqSubtitle")}
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ.map((item, index) => {
              const isOpen = openFaq === index;
              const contentId = `membership-faq-${index}`;
              return (
                <div key={index} className="rounded-md border border-border bg-background">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                  >
                    <span className="text-sm font-bold text-foreground sm:text-base">{item.question[lang]}</span>
                    <ChevronDown className={cn("h-5 w-5 shrink-0 text-muted transition-transform", isOpen && "rotate-180 text-primary")} aria-hidden="true" />
                  </button>
                  {isOpen ? (
                    <div id={contentId} className="border-t border-border px-5 py-4">
                      <p className="text-sm leading-relaxed text-muted">{item.answer[lang]}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-md border border-border bg-background p-4">
            <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-muted">
              {lang === "id"
                ? "Masih ada pertanyaan? Admin kami bisa bantu rekomendasikan program dan paket yang sesuai."
                : "Still have questions? Our admin can help recommend the right program and plan for you."}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">{t("nav.trial")}</p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-[0.95] tracking-[0.02em] text-foreground sm:text-4xl md:text-5xl">
            {t("membership.readyTake")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted">{t("membership.readyTakeDesc")}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={buildWaLink(consultMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t("action.consultWA")}</span>
            </a>
            <a href="/trial" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto">
              <Swords className="h-4 w-4" aria-hidden="true" />
              <span>{t("action.tryFree")}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
