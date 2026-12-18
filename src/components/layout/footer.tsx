"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SITE } from "@/content/site";
import { PROGRAMS } from "@/content/programs";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const QUICK_LINKS = [
  { href: "/", key: "nav.home" },
  { href: "/about", key: "nav.about" },
  { href: "/programs", key: "nav.programs" },
  { href: "/schedule", key: "nav.schedule" },
  { href: "/membership", key: "nav.membership" },
  { href: "/champions", key: "nav.champions" },
  { href: "/gallery", key: "nav.gallery" },
  { href: "/contact", key: "nav.contact" },
] as const;

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="border-t border-border bg-surface text-muted" id="footer">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-12">
          <div className="space-y-5">
            <Link href="/" className="group inline-flex items-center">
              <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-md border border-primary/40 bg-primary-muted/60 transition-colors group-hover:border-primary">
                <Image
                  src="/images/logo.png"
                  alt="Black Ant Academy logo"
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
              </div>
            </Link>

            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90">
              {SITE.tagline[lang]}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {SITE.description[lang]}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Black Ant Academy"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface-elevated text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Black Ant Academy"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface-elevated text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="border-l-2 border-primary pl-3 font-display text-lg uppercase tracking-wider text-foreground">
              {t("footer.quickLinks")}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-6 items-center transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="border-l-2 border-primary pl-3 font-display text-lg uppercase tracking-wider text-foreground">
              {t("nav.programs")}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {PROGRAMS.map((program) => (
                <li key={program.slug}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="inline-flex min-h-6 items-center transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {program.name[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="border-l-2 border-primary pl-3 font-display text-lg uppercase tracking-wider text-foreground">
              {t("contact.info")}
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="leading-relaxed">{SITE.address[lang]}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={SITE.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {SITE.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="leading-relaxed">{t("contact.hoursDetail")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-6 text-xs sm:flex-row sm:items-center">
          <p className="text-muted">
            &copy; {COPYRIGHT_YEAR} {SITE.name}. {t("footer.rights")}
          </p>
          <p className="font-display uppercase tracking-[0.2em] text-foreground/80">
            Kecil bukan berarti lemah.
          </p>
        </div>
      </div>
    </footer>
  );
}
