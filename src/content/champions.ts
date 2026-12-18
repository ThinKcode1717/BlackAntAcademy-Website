import type { LocalizedString } from "./types";

export type ChampionMedal = "gold" | "silver" | "bronze";
export type ChampionProgram = "MMA" | "Muay Thai" | "Boxing" | "BJJ" | "Wushu";

// Data minimization: only public-safe fields are stored. No age, school,
// parent/guardian, or membership details are collected for this section.
export type Champion = {
  slug: string;
  publicName: string;
  program: ChampionProgram;
  medal: ChampionMedal;
  resultLabel: LocalizedString;
  event: string;
  division?: LocalizedString;
  year: number;
  photo: string; // local public asset
  pos: string; // object/background position, e.g. "center 20%"
  story: LocalizedString;
};

export type ChampionEventHighlight = {
  event: string;
  year: number;
  source: string;
  summary: LocalizedString;
  gold: number;
  silver: number;
  bronze: number;
  athletes?: number;
};

// Real event summaries from IG @blackant.academy (public posts). Names/photos per athlete not verified.
export const CHAMPION_EVENT_HIGHLIGHTS: ChampionEventHighlight[] = [
  {
    event: "Kejurprov IBCA MMA Blitar",
    year: 2026,
    source: "Instagram @blackant.academy (DdgNTghE2uu)",
    summary: {
      id: "Di Kejurprov IBCA MMA Blitar, 9 atlet Black Ant turun bertanding dan membawa pulang 4 emas dan 4 perak.",
      en: "At the IBCA MMA Provincial Championship in Blitar, 9 Black Ant athletes competed and brought home 4 gold and 4 silver medals.",
    },
    gold: 4,
    silver: 4,
    bronze: 0,
    athletes: 9,
  },
  {
    event: "Muaythai Championship",
    year: 2026,
    source: "Instagram @blackant.academy (DdgY3hZgT3b)",
    summary: {
      id: "Di Muaythai Championship, tim Black Ant pulang dengan 3 emas, 2 perak, dan 3 perunggu.",
      en: "At the Muaythai Championship, Team Black Ant came home with 3 gold, 2 silver, and 3 bronze medals.",
    },
    gold: 3,
    silver: 2,
    bronze: 3,
  },
];

// Dummy spotlight athletes for UI/mockup. Replace with verified real data + consent before publishing as real.
export const CHAMPIONS: Champion[] = [
  {
    slug: "raka-pratama",
    publicName: "Raka Pratama",
    program: "MMA",
    medal: "gold",
    resultLabel: { id: "Juara 1 / Emas", en: "1st Place / Gold" },
    event: "Kejurprov IBCA MMA Blitar",
    division: { id: "MMA Competition", en: "MMA Competition" },
    year: 2026,
    photo: "/images/champions/champ-4.jpg",
    pos: "center 18%",
    story: {
      id: "Mulai dari kelas reguler, Raka konsisten ikut latihan teknik dan sparring. Di persiapan event, dia nambah sesi conditioning dan turun dengan mental tenang.",
      en: "Starting from regular classes, Raka consistently trained technique and sparring. Before the event, he added conditioning sessions and competed with a calm mindset.",
    },
  },
  {
    slug: "naufal-akbar",
    publicName: "Naufal Akbar",
    program: "MMA",
    medal: "silver",
    resultLabel: { id: "Podium / Perak", en: "Podium / Silver" },
    event: "Kejurprov IBCA MMA Blitar",
    division: { id: "MMA Regular", en: "MMA Regular" },
    year: 2026,
    photo: "/images/champions/champ-1.jpg",
    pos: "center 18%",
    story: {
      id: "Naufal dikenal rajin hadir dan cepat belajar teknik dasar. Ini pengalaman kompetisi pertamanya dan langsung pulang dengan medali perak.",
      en: "Naufal is known for showing up consistently and picking up fundamentals fast. This was his first competition and he came home with a silver medal.",
    },
  },
  {
    slug: "dimas-arjuna",
    publicName: "Dimas Arjuna",
    program: "Muay Thai",
    medal: "bronze",
    resultLabel: { id: "Podium / Perunggu", en: "Podium / Bronze" },
    event: "Muaythai Championship",
    division: { id: "Muay Thai Class", en: "Muay Thai Class" },
    year: 2026,
    photo: "/images/champions/champ-3.jpg",
    pos: "center 22%",
    story: {
      id: "Awalnya ikut buat fitness dan belajar bela diri. Setelah beberapa bulan latihan, Dimas berani ikut kejuaraan dan dapat podium pertama.",
      en: "He first joined for fitness and self-defense. After a few months of training, Dimas took the leap to compete and earned his first podium.",
    },
  },
  {
    slug: "keyla-putri",
    publicName: "Keyla Putri",
    program: "Muay Thai",
    medal: "gold",
    resultLabel: { id: "Juara 1 / Emas", en: "1st Place / Gold" },
    event: "Muaythai Championship",
    division: { id: "Muay Thai Competition", en: "Muay Thai Competition" },
    year: 2026,
    photo: "/images/champions/champ-2.jpg",
    pos: "center 20%",
    story: {
      id: "Keyla rutin ikut kelas teknik dan conditioning. Fokusnya bagus, geraknya rapi, dan tampil percaya diri saat pertandingan.",
      en: "Keyla regularly attends technique and conditioning classes. Her focus is sharp, her movement clean, and she competed with confidence.",
    },
  },
];

export const CHAMPION_STATS = {
  totalMedals: CHAMPION_EVENT_HIGHLIGHTS.reduce((s, e) => s + e.gold + e.silver + e.bronze, 0),
  gold: CHAMPION_EVENT_HIGHLIGHTS.reduce((s, e) => s + e.gold, 0),
  silver: CHAMPION_EVENT_HIGHLIGHTS.reduce((s, e) => s + e.silver, 0),
  bronze: CHAMPION_EVENT_HIGHLIGHTS.reduce((s, e) => s + e.bronze, 0),
  athletes: CHAMPION_EVENT_HIGHLIGHTS.reduce((s, e) => s + (e.athletes ?? 0), 0),
};
