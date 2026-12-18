"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Menu, Moon, Sun, Swords, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useLang } from "@/i18n/lang-context";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrollSnapshot() {
  return window.scrollY > 20;
}

function getScrollServerSnapshot() {
  return false;
}

const NAV_ITEMS = [
  { href: "/", key: "nav.home" },
  { href: "/about", key: "nav.about" },
  { href: "/programs", key: "nav.programs" },
  { href: "/schedule", key: "nav.schedule" },
  { href: "/membership", key: "nav.membership" },
  { href: "/champions", key: "nav.champions" },
  { href: "/gallery", key: "nav.gallery" },
  { href: "/contact", key: "nav.contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { t, lang, setLang } = useLang();
  const { resolvedTheme, setTheme } = useTheme();
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollSnapshot,
    getScrollServerSnapshot
  );
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"program" | "about" | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest("[data-nav-dropdown]")) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const navTone = scrolled
    ? "bg-background/92 backdrop-blur-md border-b border-border shadow-lg shadow-black/20"
    : "bg-transparent border-b border-transparent";

  const programItems = [
    { href: "/programs", key: "nav.programs" },
    { href: "/schedule", key: "nav.schedule" },
    { href: "/membership", key: "nav.membership" },
  ] as const;
  const aboutItems = [
    { href: "/about", key: "nav.about" },
    { href: "/gallery", key: "nav.gallery" },
    { href: "/contact", key: "nav.contact" },
  ] as const;
  const isProgramActive = programItems.some((item) => isActive(item.href));
  const isAboutActive = aboutItems.some((item) => isActive(item.href));

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          navTone,
          scrolled ? "py-2" : "py-3 md:py-3.5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center"
            aria-label="Black Ant Academy home"
          >
            <Image
              src="/images/logo.png"
              alt="Black Ant Academy logo"
              width={224}
              height={160}
              className="h-12 w-auto object-contain transition-opacity group-hover:opacity-85 sm:h-14 lg:h-16"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            <Link
              href="/"
              aria-current={isActive("/") ? "page" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isActive("/")
                  ? "bg-primary-muted/40 text-primary"
                  : "text-muted hover:text-foreground"
              )}
            >
              {t("nav.home")}
            </Link>

            <div className="relative" data-nav-dropdown>
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "program" ? null : "program")}
                aria-expanded={openMenu === "program"}
                aria-haspopup="menu"
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isProgramActive || openMenu === "program"
                    ? "bg-primary-muted/40 text-primary"
                    : "text-muted hover:text-foreground"
                )}
              >
                {t("nav.programs")}
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    openMenu === "program" && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
              {openMenu === "program" && (
                <div
                  role="menu"
                  className="absolute left-0 top-[calc(100%+8px)] min-w-[210px] rounded-md border border-border bg-surface p-1.5 shadow-xl shadow-black/30"
                >
                  {programItems.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpenMenu(null)}
                        className={cn(
                          "flex min-h-10 items-center justify-between gap-3 rounded px-3 py-2 text-sm font-semibold transition-colors",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          active
                            ? "bg-primary-muted/40 text-primary"
                            : "text-foreground/85 hover:bg-primary-muted/30 hover:text-foreground"
                        )}
                      >
                        <span>{t(item.key)}</span>
                        {active && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/champions"
              aria-current={isActive("/champions") ? "page" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isActive("/champions")
                  ? "bg-primary-muted/40 text-primary"
                  : "text-muted hover:text-foreground"
              )}
            >
              {t("nav.champions")}
            </Link>

            <div className="relative" data-nav-dropdown>
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "about" ? null : "about")}
                aria-expanded={openMenu === "about"}
                aria-haspopup="menu"
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isAboutActive || openMenu === "about"
                    ? "bg-primary-muted/40 text-primary"
                    : "text-muted hover:text-foreground"
                )}
              >
                {t("nav.about")}
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    openMenu === "about" && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
              {openMenu === "about" && (
                <div
                  role="menu"
                  className="absolute left-0 top-[calc(100%+8px)] min-w-[210px] rounded-md border border-border bg-surface p-1.5 shadow-xl shadow-black/30"
                >
                  {aboutItems.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpenMenu(null)}
                        className={cn(
                          "flex min-h-10 items-center justify-between gap-3 rounded px-3 py-2 text-sm font-semibold transition-colors",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          active
                            ? "bg-primary-muted/40 text-primary"
                            : "text-foreground/85 hover:bg-primary-muted/30 hover:text-foreground"
                        )}
                      >
                        <span>{t(item.key)}</span>
                        {active && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={
                mounted && resolvedTheme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                mounted && resolvedTheme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-gold" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
              )}
            </button>

            <div
              className="inline-flex items-center rounded-md border border-border bg-surface p-1"
              role="group"
              aria-label="Language"
            >
              {(["id", "en"] as const).map((locale) => (
                <button
                  key={locale}
                  type="button"
                  onClick={() => setLang(locale)}
                  aria-pressed={lang === locale}
                  className={cn(
                    "min-h-9 min-w-9 rounded px-2 text-xs font-bold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    lang === locale
                      ? "bg-primary text-white"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {locale.toUpperCase()}
                </button>
              ))}
            </div>

            <Link
              href="/trial"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Swords className="h-4 w-4" aria-hidden="true" />
              <span>{t("action.register")}</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-x-0 top-[72px] z-40 border-b border-border bg-background/97 backdrop-blur-md lg:hidden",
          "transition-all duration-200",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 pointer-events-none opacity-0"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <nav className="flex flex-col" aria-label="Mobile primary">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center border-b border-border/60 py-3 text-base font-semibold tracking-wide transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    active
                      ? "text-primary"
                      : "text-foreground/85 hover:text-primary"
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div
              className="inline-flex items-center rounded-md border border-border bg-surface p-1"
              role="group"
              aria-label="Language"
            >
              {(["id", "en"] as const).map((locale) => (
                <button
                  key={locale}
                  type="button"
                  onClick={() => {
                    setLang(locale);
                  }}
                  aria-pressed={lang === locale}
                  className={cn(
                    "min-h-11 min-w-11 rounded px-3 text-sm font-bold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    lang === locale
                      ? "bg-primary text-white"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {locale.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={
                mounted && resolvedTheme === "dark"
                  ? lang === "id"
                    ? "Ganti ke tema terang"
                    : "Switch to light mode"
                  : lang === "id"
                    ? "Ganti ke tema gelap"
                    : "Switch to dark mode"
              }
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-gold" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/trial"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Swords className="h-4 w-4" aria-hidden="true" />
              <span>{t("action.register")}</span>
            </Link>
          </div>

          <p className="mt-4 text-xs tracking-wide text-muted">
            Jl. Kavling DPR II No. 17, Sidoarjo
          </p>
        </div>
      </div>
    </>
  );
}
