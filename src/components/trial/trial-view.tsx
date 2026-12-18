"use client";

import { useLang } from "@/i18n/lang-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { TrialForm } from "./trial-form";

export function TrialView() {
  const { t } = useLang();

  return (
    <section className="border-b border-border bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("nav.trial")}
          title={t("trial.title")}
          subtitle={t("trial.subtitle")}
          titleAs="h1"
        />
        <div className="mt-10">
          <TrialForm />
        </div>
      </div>
    </section>
  );
}
