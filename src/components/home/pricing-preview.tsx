"use client";

import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { PRICING } from "@/content/pricing";
import { buildWaLink } from "@/lib/wa";
import { formatIDR, cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";

const SUITABLE_FOR: Record<string, { id: string; en: string }> = {
  "bronze-4-sesi": {
    id: "Cocok untuk mulai latihan rutin",
    en: "Good for starting a training routine",
  },
  "silver-8-sesi": {
    id: "Cocok untuk yang ingin rutin latihan tiap minggu",
    en: "Good for building a consistent weekly routine",
  },
  "gold-1-bulan": {
    id: "Cocok untuk yang ingin latihan lebih sering",
    en: "Good for those who want to train more often",
  },
};

export function PricingPreview() {
  const { t, lang } = useLang();

  return (
    <section className="border-b border-border bg-background py-20 md:py-28" id="pricing">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("home.investment")}
          title={t("membership.title")}
          subtitle={t("membership.subtitle")}
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING.map((plan) => {
            const message =
              lang === "id"
                ? `Halo Admin Black Ant Academy, saya ingin tanya tentang paket ${plan.name.id}.`
                : `Hi Black Ant Academy admin, I'd like to ask about the ${plan.name.en} plan.`;
            const suitable = SUITABLE_FOR[plan.slug];

            return (
              <article
                key={plan.slug}
                className={cn(
                  "relative flex h-full flex-col rounded-md border p-7 md:p-8",
                  plan.highlight
                    ? "border-primary bg-surface shadow-[0_0_0_1px_rgba(227,27,35,0.25)]"
                    : "border-border bg-surface",
                )}
              >
                {plan.highlight ? (
                  <span className="absolute -top-3 left-7 inline-flex rounded-sm bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    {t("membership.popular")}
                  </span>
                ) : null}

                <div className="border-b border-border pb-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                    {plan.name[lang]}
                  </p>
                  <div className="mt-4 flex items-end gap-2">
                    <p className="font-display text-4xl uppercase leading-none tracking-[0.02em] text-foreground sm:text-5xl">
                      {plan.price > 0 ? formatIDR(plan.price) : "Rp 0"}
                    </p>
                    <span className="pb-1 text-sm text-muted">/ {plan.unit[lang]}</span>
                  </div>
                  {suitable ? (
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {suitable[lang]}
                    </p>
                  ) : null}
                </div>

                <div className="flex-1 py-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/80">
                    {t("membership.includes")}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {plan.benefits.map((benefit) => (
                      <li key={benefit.id} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{benefit[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWaLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    plan.highlight
                      ? "bg-primary text-white hover:bg-primary-hover"
                      : "border border-border bg-background text-foreground hover:border-primary/40 hover:bg-surface-elevated",
                  )}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{plan.ctaLabel[lang]}</span>
                </a>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          {lang === "id" ? "Butuh detail paket lengkap? " : "Need full plan details? "}
          <Link
            href="/membership"
            className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {lang === "id" ? "Lihat halaman membership" : "See membership page"}
          </Link>
        </p>
      </div>
    </section>
  );
}
