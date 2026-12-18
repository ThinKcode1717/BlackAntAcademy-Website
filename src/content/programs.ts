import { MEDIA } from "./media";
import type { Program } from "./types";

export const PROGRAMS: Program[] = [
  {
    slug: "muay-thai",
    name: { id: "Muay Thai", en: "Muay Thai" },
    category: "striking",
    shortDesc: {
      id: "Seni Delapan Tungkai asal Thailand untuk pertahanan diri dan kebugaran total.",
      en: "The Art of Eight Limbs from Thailand for self-defense and total body fitness.",
    },
    fullDesc: {
      id: "Muay Thai adalah seni beladiri legendaris yang memanfaatkan kepalan tangan, siku, lutut, dan tulang kering. Kelas kami didesain aman bagi pemula, membantu menurunkan berat badan, membentuk otot, sekaligus mempelajari teknik perlindungan diri yang sangat efektif dalam situasi nyata.",
      en: "Muay Thai is a legendary martial art utilizing punches, elbows, knees, and shins. Our classes are designed to be safe for beginners, helping you lose weight, build muscle, and learn self-defense techniques highly effective in real-world situations.",
    },
    level: ["Pemula / Beginner", "Menengah / Intermediate", "Atlet / Athlete"],
    image: MEDIA.programs.muayThai,
    gallery: [MEDIA.programs.muayThai, MEDIA.hero],
    relatedCoaches: ["gunawan-sutrisno", "coach-randy"],
    icon: "Swords",
  },
  {
    slug: "boxing-kickboxing",
    name: { id: "Boxing & Kickboxing", en: "Boxing & Kickboxing" },
    category: "striking",
    shortDesc: {
      id: "Gabungan seni tinju barat dan tendangan dinamis untuk kardio maksimal.",
      en: "A mix of western boxing and dynamic kicks for maximum cardiovascular endurance.",
    },
    fullDesc: {
      id: "Menggabungkan kelincahan gerak kaki tinju tradisional dengan tendangan eksplosif Kickboxing. Fokus utama kelas ini adalah melatih koordinasi, stamina kardiovaskular, kecepatan reaksi, dan ketahanan fisik. Sempurna bagi Anda yang mencari workout berenergi tinggi.",
      en: "Combines the footwork agility of traditional boxing with the explosive kicks of Kickboxing. This class focuses on coordination, cardiovascular stamina, reaction speed, and physical endurance. Perfect for those looking for a high-energy workout.",
    },
    level: ["Semua Level / All Levels"],
    image: MEDIA.programs.boxingKickboxing,
    gallery: [MEDIA.programs.boxingKickboxing, MEDIA.hero],
    relatedCoaches: ["coach-randy"],
    icon: "ShieldAlert",
  },
  {
    slug: "mma",
    name: { id: "Mixed Martial Arts (MMA)", en: "Mixed Martial Arts (MMA)" },
    category: "striking",
    shortDesc: {
      id: "Integrasi menyeluruh striking, grappling, dan pertarungan bawah (ground fight).",
      en: "Comprehensive integration of striking, grappling, and ground fighting.",
    },
    fullDesc: {
      id: "MMA adalah puncak dari olahraga combat modern, menggabungkan teknik terbaik dari Muay Thai, Boxing, Wrestling, dan Jiu-Jitsu. Di kelas ini, Anda akan belajar transisi mulus dari berdiri hingga pertarungan bawah, kuncian, dan kontrol posisi.",
      en: "MMA is the pinnacle of modern combat sports, combining the best techniques from Muay Thai, Boxing, Wrestling, and Jiu-Jitsu. In this class, you will learn seamless transitions from standing to ground fighting, submissions, and positional control.",
    },
    level: ["Menengah / Intermediate", "Atlet / Athlete"],
    image: MEDIA.programs.mma,
    gallery: [MEDIA.programs.mma, MEDIA.hero],
    relatedCoaches: ["gunawan-sutrisno", "coach-bagus"],
    icon: "Shield",
  },
  {
    slug: "bjj-grappling",
    name: { id: "BJJ & Grappling", en: "BJJ & Submission Grappling" },
    category: "grappling",
    shortDesc: {
      id: "Seni kuncian, bantingan, dan kontrol posisi tanpa pukulan.",
      en: "The art of submission, takedowns, and positional control without strikes.",
    },
    fullDesc: {
      id: "Brazilian Jiu-Jitsu (BJJ) berfokus pada pertarungan bawah dengan menggunakan leverage, teknik, dan posisi untuk mengalahkan lawan yang lebih besar. Melatih kesabaran, taktik, dan ketangguhan mental. Sangat cocok untuk pertahanan diri realistis.",
      en: "Brazilian Jiu-Jitsu (BJJ) focuses on ground fighting, using leverage, technique, and position to overcome larger opponents. Trains patience, tactics, and mental toughness. Highly suited for realistic self-defense.",
    },
    level: ["Pemula / Beginner", "Menengah / Intermediate"],
    image: MEDIA.programs.bjjGrappling,
    gallery: [MEDIA.programs.bjjGrappling, MEDIA.hero],
    relatedCoaches: ["coach-bagus"],
    icon: "Activity",
  },
  {
    slug: "wushu-sanda",
    name: { id: "Wushu Sanda", en: "Wushu Sanda" },
    category: "striking",
    shortDesc: {
      id: "Bela diri kickboxing Tiongkok modern dengan teknik bantingan eksplosif.",
      en: "Modern Chinese kickboxing martial art featuring explosive takedowns.",
    },
    fullDesc: {
      id: "Wushu Sanda (atau Sanshou) menggabungkan teknik pukulan, tendangan cepat, dan bantingan tangkisan khas Tiongkok. Di bawah asuhan Coach Gunawan yang berpengalaman, kelas ini menekankan pada akurasi, kecepatan, dan bantingan dinamis.",
      en: "Wushu Sanda (or Sanshou) combines punches, rapid kicks, and wrestling sweeps typical of Chinese combat. Taught directly by Coach Gunawan, an experienced practitioner, this class emphasizes accuracy, speed, and dynamic throws.",
    },
    level: ["Semua Level / All Levels", "Kompetisi / Competition"],
    image: MEDIA.programs.wushuSanda,
    gallery: [MEDIA.programs.wushuSanda, MEDIA.hero],
    relatedCoaches: ["gunawan-sutrisno"],
    icon: "Zap",
  },
  {
    slug: "functional-training",
    name: { id: "Functional Training", en: "Functional Training" },
    category: "fitness",
    shortDesc: {
      id: "Latihan beban tubuh dan ketahanan untuk pengkondisian fisik petarung.",
      en: "Bodyweight and resistance training for fighter-level physical conditioning.",
    },
    fullDesc: {
      id: "Sesi high-intensity circuit training yang dirancang untuk memperkuat core, meningkatkan kapasitas paru-paru, kelenturan, serta membakar lemak secara intensif. Menggunakan kettlebell, slam ball, battle ropes, dan berat tubuh sendiri.",
      en: "A high-intensity circuit training session designed to strengthen the core, improve lung capacity, flexibility, and burn fat intensively. Utilizes kettlebells, slam balls, battle ropes, and bodyweight.",
    },
    level: ["Semua Level / All Levels"],
    image: MEDIA.programs.functionalTraining,
    gallery: [MEDIA.programs.functionalTraining, MEDIA.hero],
    relatedCoaches: ["umi-khilmi"],
    icon: "Dumbbell",
  },
];
