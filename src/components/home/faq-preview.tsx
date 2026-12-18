"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { FAQ } from "@/content/faq";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";

const ITEMS = FAQ.slice(0, 5);

export function FaqPreview() {
  const { t, lang } = useLang();
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="border-b border-border bg-surface py-20 md:py-28" id="faq">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title={t("membership.faq")}
            subtitle={t("membership.faqSubtitle")}
          />
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {lang === "id" ? "Masih ada pertanyaan? Hubungi admin" : "Still have questions? Contact admin"}
          </Link>
        </div>

        <div className="rounded-md border border-border bg-background">
          {ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={item.question.en} className="border-b border-border last:border-b-0">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex min-h-14 w-full items-start justify-between gap-4 px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary md:px-6"
                  >
                    <span className="text-sm font-bold leading-relaxed text-foreground sm:text-base">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={cn(
                        "mt-0.5 h-5 w-5 shrink-0 text-primary transition-transform duration-200 motion-reduce:transition-none",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted md:px-6">
                      {item.answer[lang]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
