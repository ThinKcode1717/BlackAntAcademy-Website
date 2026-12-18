"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { buildWaLink } from "@/lib/wa";
import { cn } from "@/lib/utils";

type WaTopic = {
  kind: "wa";
  id: string;
  label: { id: string; en: string };
  message: string;
};

type PageTopic = {
  kind: "page";
  id: string;
  label: { id: string; en: string };
  href: string;
};

type Topic = WaTopic | PageTopic;

/**
 * Quick topics in the Anty panel.
 * "wa" topics open WhatsApp with a prefilled message (need a human/admin answer).
 * "page" topics navigate to the relevant website page (info already published there).
 */
const TOPICS: Topic[] = [
  {
    kind: "wa",
    id: "beginner",
    label: {
      id: "Saya pemula, mau tanya kelas yang cocok",
      en: "I'm a beginner, which class fits me?",
    },
    message:
      "Halo Admin Black Ant Academy, saya pemula dan ingin tanya kelas yang paling cocok untuk saya.",
  },
  {
    kind: "wa",
    id: "trial",
    label: {
      id: "Mau coba trial class / visit dulu",
      en: "I want to try a trial class / visit first",
    },
    message:
      "Halo Admin Black Ant Academy, saya ingin coba trial class atau datang 1x visit dulu. Bagaimana caranya dan jadwalnya kapan?",
  },
  {
    kind: "wa",
    id: "register",
    label: {
      id: "Mau daftar / tanya cara mulai",
      en: "I want to register / how to start",
    },
    message:
      "Halo Admin Black Ant Academy, saya ingin daftar atau tanya cara mulai latihan. Mohon info langkah berikutnya.",
  },
  {
    kind: "wa",
    id: "private",
    label: {
      id: "Mau tanya latihan privat",
      en: "Ask about private training",
    },
    message:
      "Halo Admin Black Ant Academy, saya ingin tanya latihan privat. Mohon info jadwal dan biayanya.",
  },
  {
    kind: "wa",
    id: "gear",
    label: {
      id: "Perlu bawa perlengkapan apa untuk latihan pertama?",
      en: "What should I bring for my first training?",
    },
    message:
      "Halo Admin Black Ant Academy, saya pemula dan ingin tanya perlengkapan apa yang perlu disiapkan untuk latihan pertama.",
  },
  {
    kind: "wa",
    id: "student-discount",
    label: {
      id: "Saya mahasiswa, mau tanya diskon 10%",
      en: "I'm a student, ask about the 10% discount",
    },
    message:
      "Halo Admin Black Ant Academy, saya mahasiswa dan ingin tanya diskon mahasiswa 10% serta cara daftarnya.",
  },
  {
    kind: "page",
    id: "pricing",
    label: {
      id: "Lihat harga & paket",
      en: "Pricing & packages",
    },
    href: "/membership",
  },
  {
    kind: "page",
    id: "schedule",
    label: {
      id: "Lihat jadwal kelas",
      en: "Class schedule",
    },
    href: "/schedule",
  },
  {
    kind: "page",
    id: "location",
    label: {
      id: "Lokasi & peta",
      en: "Location & map",
    },
    href: "/contact",
  },
];

export function AntyFloat() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (panelRef.current && !panelRef.current.contains(target)) {
        // Keep toggle button clicks working by ignoring clicks on the trigger.
        const trigger = document.getElementById("anty-trigger");
        if (trigger && trigger.contains(target)) return;
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const handleChip = (message: string) => {
    window.open(buildWaLink(message), "_blank", "noopener,noreferrer");
  };

  const subtitle =
    lang === "id"
      ? "Chat admin atau jelajahi website"
      : "Chat admin or browse the website";
  const panelTitle = lang === "id" ? "Pilih topik" : "Pick a topic";

  return (
    <div className="pointer-events-none fixed bottom-[5.75rem] right-4 z-50 md:bottom-6 md:right-6">
      <div className="relative flex flex-col items-end">
        <div
          ref={panelRef}
          id="anty-panel"
          role="dialog"
          aria-label="Anty quick chat"
          aria-hidden={!open}
          inert={!open}
          className={cn(
            "mb-3 w-[min(calc(100vw-2rem),22rem)] origin-bottom-right rounded-2xl border border-border bg-surface/96 shadow-2xl shadow-black/30 backdrop-blur-md transition-all duration-200",
            open
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-2 scale-95 opacity-0"
          )}
        >
          <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-primary/60 bg-primary-muted/50 ring-2 ring-primary/20">
                <Image
                  src="/images/anty.png"
                  alt="Anty mascot"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg uppercase tracking-[0.08em] text-foreground">
                  Anty
                </p>
                <p className="text-xs font-medium tracking-wide text-muted">
                  {subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface-elevated text-muted transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={lang === "id" ? "Tutup panel Anty" : "Close Anty panel"}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="px-4 py-4">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
              {panelTitle}
            </p>
            <div className="max-h-[min(48vh,360px)] overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]">
              <div className="flex flex-col gap-2">
                {TOPICS.map((topic) =>
                  topic.kind === "wa" ? (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleChip(topic.message)}
                      className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 text-left text-sm font-semibold leading-snug text-foreground/90 transition-colors hover:border-primary/50 hover:bg-primary-muted/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <span>{topic.label[lang]}</span>
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-primary/70"
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link
                      key={topic.id}
                      href={topic.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 text-left text-sm font-semibold leading-snug text-foreground/90 transition-colors hover:border-primary/50 hover:bg-primary-muted/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <span>{topic.label[lang]}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  ),
                )}
              </div>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-muted">
              {lang === "id"
                ? "Topik dengan ikon chat membuka WhatsApp dengan pesan siap kirim. Topik berpanah mengantar ke halaman terkait di website."
                : "Chat topics open WhatsApp with a ready-to-send message. Arrow topics take you to the related page on this website."}
            </p>
          </div>
        </div>

        <button
          id="anty-trigger"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? (lang === "id" ? "Tutup Anty" : "Close Anty") : (lang === "id" ? "Buka Anty" : "Open Anty")}
          aria-expanded={open}
          aria-controls="anty-panel"
          className={cn(
            "group pointer-events-auto relative inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary/60 bg-surface shadow-lg shadow-black/30 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            open ? "ring-2 ring-primary/30" : "ring-2 ring-primary/10"
          )}
        >
          <span className="sr-only">Anty</span>
          <Image
            src="/images/anty.png"
            alt=""
            fill
            sizes="56px"
            className={cn(
              "rounded-full object-cover transition-opacity duration-200",
              open ? "opacity-0" : "opacity-100"
            )}
            aria-hidden="true"
          />
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center rounded-full bg-primary text-white transition-opacity duration-200",
              open ? "opacity-100" : "opacity-0"
            )}
            aria-hidden="true"
          >
            <X className="h-5 w-5" />
          </span>
          {!open && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white shadow-sm">
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
