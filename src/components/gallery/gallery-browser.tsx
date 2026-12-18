"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { MEDIA } from "@/content/media";
import { CHAMPIONS } from "@/content/champions";
import { cn } from "@/lib/utils";

type GalleryCategory = "facility" | "training" | "coach" | "champions";

type GalleryItem = {
  src: string;
  category: GalleryCategory;
  alt: { id: string; en: string };
  label: { id: string; en: string };
  subtitle?: { id: string; en: string };
};

const GALLERY_ITEMS: GalleryItem[] = [
  // Fasilitas
  {
    src: MEDIA.hero,
    category: "facility",
    alt: {
      id: "Suasana latihan di Black Ant Academy Sidoarjo",
      en: "Training atmosphere at Black Ant Academy Sidoarjo",
    },
    label: { id: "Suasana Akademi", en: "Academy Atmosphere" },
  },

  // Latihan — subtitle menjelaskan cabangnya
  {
    src: MEDIA.programs.muayThai,
    category: "training",
    alt: { id: "Latihan Muay Thai", en: "Muay Thai training" },
    label: { id: "Muay Thai", en: "Muay Thai" },
    subtitle: { id: "Striking • Seni delapan anggota tubuh", en: "Striking • The art of eight limbs" },
  },
  {
    src: MEDIA.programs.mma,
    category: "training",
    alt: { id: "Latihan MMA", en: "MMA training" },
    label: { id: "MMA", en: "MMA" },
    subtitle: { id: "Mixed Martial Arts • Kombinasi striking & grappling", en: "Mixed Martial Arts • Striking and grappling combined" },
  },
  {
    src: MEDIA.programs.bjjGrappling,
    category: "training",
    alt: { id: "Latihan BJJ dan grappling", en: "BJJ and grappling training" },
    label: { id: "BJJ / Grappling", en: "BJJ / Grappling" },
    subtitle: { id: "Grappling • Kuncian dan ground game", en: "Grappling • Submissions and ground game" },
  },
  {
    src: MEDIA.programs.boxingKickboxing,
    category: "training",
    alt: { id: "Latihan boxing dan kickboxing", en: "Boxing and kickboxing training" },
    label: { id: "Boxing & Kickboxing", en: "Boxing & Kickboxing" },
    subtitle: { id: "Striking • Tinju dan tendangan", en: "Striking • Punches and kicks" },
  },
  {
    src: MEDIA.programs.wushuSanda,
    category: "training",
    alt: { id: "Latihan Wushu Sanda", en: "Wushu Sanda training" },
    label: { id: "Wushu Sanda", en: "Wushu Sanda" },
    subtitle: { id: "Striking • Sanshou / Sanda", en: "Striking • Sanshou / Sanda" },
  },
  {
    src: MEDIA.programs.functionalTraining,
    category: "training",
    alt: { id: "Sesi functional training", en: "Functional training session" },
    label: { id: "Functional Training", en: "Functional Training" },
    subtitle: { id: "Kebugaran • Conditioning & kekuatan", en: "Fitness • Conditioning and strength" },
  },

  // Coach
  {
    src: MEDIA.coaches.gunawan,
    category: "coach",
    alt: { id: "Coach Gunawan Sutrisno Putra", en: "Coach Gunawan Sutrisno Putra" },
    label: { id: "Coach Gunawan", en: "Coach Gunawan" },
    subtitle: { id: "Tim pelatih Black Ant Academy", en: "Black Ant Academy coaching team" },
  },
  {
    src: MEDIA.coaches.umi,
    category: "coach",
    alt: { id: "Coach Umi Khilmi", en: "Coach Umi Khilmi" },
    label: { id: "Coach Umi", en: "Coach Umi" },
    subtitle: { id: "Tim pelatih Black Ant Academy", en: "Black Ant Academy coaching team" },
  },

  // Champions — dari data champion (dummy, foto mockup)
  ...CHAMPIONS.map((champion) => ({
    src: champion.photo,
    category: "champions" as const,
    alt: { id: `Champion ${champion.publicName}`, en: `Champion ${champion.publicName}` },
    label: { id: champion.publicName, en: champion.publicName },
    subtitle: {
      id: `${champion.resultLabel.id} • ${champion.event}`,
      en: `${champion.resultLabel.en} • ${champion.event}`,
    },
  })),
];

const CATEGORY_META: Record<
  GalleryCategory,
  { title: { id: string; en: string }; subtitle: { id: string; en: string } }
> = {
  facility: {
    title: { id: "Fasilitas", en: "Facility" },
    subtitle: {
      id: "Suasana gym dan area latihan Black Ant Academy.",
      en: "The gym and training area at Black Ant Academy.",
    },
  },
  training: {
    title: { id: "Latihan", en: "Training" },
    subtitle: {
      id: "Muay Thai, MMA, BJJ, Boxing & Kickboxing, Wushu Sanda, dan Functional Training.",
      en: "Muay Thai, MMA, BJJ, Boxing & Kickboxing, Wushu Sanda, and Functional Training.",
    },
  },
  coach: {
    title: { id: "Coach", en: "Coaches" },
    subtitle: {
      id: "Orang-orang yang menemani latihanmu di lapangan.",
      en: "The people guiding you on the training floor.",
    },
  },
  champions: {
    title: { id: "Champions", en: "Champions" },
    subtitle: {
      id: "Atlet Black Ant yang sudah bertanding dan membawa pulang hasil.",
      en: "Black Ant athletes who competed and brought results home.",
    },
  },
};

const CATEGORY_ORDER: GalleryCategory[] = ["facility", "training", "coach", "champions"];
type FilterValue = "all" | GalleryCategory;

export function GalleryBrowser() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleItems =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);
  const shownCategories =
    filter === "all" ? CATEGORY_ORDER : [filter];

  const safeActiveIndex =
    activeIndex !== null && activeIndex < visibleItems.length ? activeIndex : null;
  const activeItem = safeActiveIndex === null ? null : visibleItems[safeActiveIndex];

  const handleFilterChange = (value: FilterValue) => {
    setFilter(value);
    setActiveIndex(null);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
  };

  useEffect(() => {
    if (safeActiveIndex === null) return;
    closeButtonRef.current?.focus();
  }, [safeActiveIndex]);

  useEffect(() => {
    if (safeActiveIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((prev) => {
          const current = prev !== null && prev < visibleItems.length ? prev : 0;
          return (current + 1) % visibleItems.length;
        });
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((prev) => {
          const current = prev !== null && prev < visibleItems.length ? prev : 0;
          return (current - 1 + visibleItems.length) % visibleItems.length;
        });
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [safeActiveIndex, closeLightbox, visibleItems.length]);

  const filters: { value: FilterValue; label: string }[] = [
    { value: "all", label: t("gallery.filter.all") },
    { value: "facility", label: t("gallery.filter.facility") },
    { value: "training", label: t("gallery.filter.training") },
    { value: "coach", label: lang === "id" ? "Coach" : "Coaches" },
    { value: "champions", label: "Champions" },
  ];

  return (
    <>
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("nav.gallery")}
            title={t("gallery.title")}
            subtitle={t("gallery.subtitle")}
            titleAs="h1"
          />

          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label={t("gallery.filter.all")}>
            {filters.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(item.value)}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 space-y-14">
            {shownCategories.map((category) => {
              const items = visibleItems.filter((item) => item.category === category);
              if (items.length === 0) return null;
              const meta = CATEGORY_META[category];
              return (
                <section key={category} aria-labelledby={`gallery-${category}`}>
                  <div className="flex flex-col gap-2 border-l-2 border-primary pl-4">
                    <h2 id={`gallery-${category}`} className="font-display text-3xl uppercase leading-none tracking-[0.02em] text-foreground sm:text-4xl">
                      {meta.title[lang]}
                    </h2>
                    <p className="max-w-2xl text-sm leading-relaxed text-muted">
                      {meta.subtitle[lang]}
                    </p>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => {
                      const index = visibleItems.indexOf(item);
                      return (
                        <li key={`${item.src}-${item.label.en}`}>
                          <button
                            type="button"
                            onClick={(e) => openLightbox(index, e.currentTarget)}
                            className="group relative block w-full overflow-hidden rounded-md border border-border bg-surface-elevated text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            aria-label={
                              lang === "id"
                                ? `Buka foto: ${item.label.id}`
                                : `Open photo: ${item.label.en}`
                            }
                          >
                            <div className="relative aspect-[4/3]">
                              <Image
                                src={item.src}
                                alt={item.alt[lang]}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/75 via-[#0A0A0B]/10 to-transparent" aria-hidden="true" />
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                                  <ZoomIn className="h-5 w-5" aria-hidden="true" />
                                </span>
                              </div>
                              <div className="absolute bottom-0 left-0 right-0 p-4">
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                                  {meta.title[lang]}
                                </p>
                                <p className="mt-1 font-display text-xl uppercase leading-none tracking-[0.02em] text-white sm:text-2xl">
                                  {item.label[lang]}
                                </p>
                                {item.subtitle ? (
                                  <p className="mt-2 line-clamp-2 text-[11px] leading-snug text-zinc-300">
                                    {item.subtitle[lang]}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {activeItem ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.label[lang]}
          onClick={closeLightbox}
        >
          <div className="relative flex w-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="flex w-full items-center justify-between gap-4 pb-3">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-200">
                {activeItem.label[lang]}{" "}
                <span className="text-zinc-400">
                  ({(safeActiveIndex ?? 0) + 1}/{visibleItems.length})
                </span>
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label={lang === "id" ? "Tutup pratinjau foto" : "Close photo preview"}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-white/10 bg-[#0A0A0B] sm:aspect-[16/10]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt[lang]}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <p className="mt-3 text-center text-xs text-zinc-400">
              {lang === "id"
                ? "Tekan Esc untuk menutup. Gunakan panah kiri/kanan untuk navigasi."
                : "Press Esc to close. Use left/right arrows to navigate."}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
