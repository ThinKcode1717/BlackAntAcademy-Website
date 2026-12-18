"use client";

import { MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { buildWaLink } from "@/lib/wa";

const DEFAULT_MESSAGE =
  "Halo Admin Black Ant Academy, saya ingin konsultasi mengenai program latihan yang cocok.";

export function MobileCtaBar() {
  const { t } = useLang();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-md md:hidden">
      <div className="px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3">
        <a
          href={buildWaLink(DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label={t("action.consultWA")}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t("action.consultWA")}</span>
        </a>
      </div>
    </div>
  );
}
