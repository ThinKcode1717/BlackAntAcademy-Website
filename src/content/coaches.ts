import { MEDIA } from "./media";
import type { Coach } from "./types";

export const COACHES: Coach[] = [
  {
    slug: "gunawan-sutrisno",
    name: "Gunawan Sutrisno Putra",
    role: { id: "Founder & Head Coach", en: "Founder & Head Coach" },
    specialties: ["Wushu Sanda", "MMA", "Striking Specialist"],
    yearsExperience: 12,
    bio: {
      id: "Coach Gunawan adalah atlet dan praktisi beladiri berpengalaman dengan rekam jejak kepelatihan yang teruji. Memiliki visi membangun mental baja dan fisik kuat bagi generasi muda di Sidoarjo.",
      en: "Coach Gunawan is an experienced martial arts athlete and practitioner with a proven coaching track record. He aims to forge iron mental and physical strength for the youth of Sidoarjo.",
    },
    photo: MEDIA.coaches.gunawan,
    certifications: [
      "Lisensi Pelatih Wushu Sanda Pengprov Jatim",
      "Mantan Atlet Sabuk Hitam Sanda",
      "Sertifikasi Wasit Juri MMA Nasional",
    ],
    instagram:
      "https://www.instagram.com/gunawan_sutrisno_putra?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
  {
    slug: "umi-khilmi",
    name: "Umi Khilmi",
    role: { id: "Co-Founder & Strength Coach", en: "Co-Founder & Strength Coach" },
    specialties: [
      "Functional Training",
      "Weight Management",
      "Kids Class Coordinator",
    ],
    yearsExperience: 8,
    bio: {
      id: "Coach Umi fokus pada pengkondisian fisik, kekuatan fungsional, dan nutrisi sehat. Beliau berdedikasi menciptakan suasana latihan yang ramah bagi wanita serta mengatur program kebugaran anak.",
      en: "Coach Umi focuses on physical conditioning, functional strength, and healthy nutrition. She is dedicated to creating a welcoming training atmosphere for women and managing kids fitness programs.",
    },
    photo: MEDIA.coaches.umi,
    certifications: [
      "Certified Personal Trainer (CPT)",
      "Strength and Conditioning Coach Specialist",
      "Nutrition Consultant Certification",
    ],
    instagram:
      "https://www.instagram.com/umi_khilmi?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
  {
    slug: "coach-randy",
    name: "Coach Randy",
    role: { id: "Striking Coach", en: "Striking Coach" },
    specialties: ["Muay Thai", "Boxing & Kickboxing"],
    yearsExperience: 7,
    bio: {
      id: "Coach Randy memiliki gaya melatih yang dinamis dan fokus pada detail teknik pukulan maupun tendangan. Sangat ramah untuk pemula yang ingin belajar dari nol.",
      en: "Coach Randy features a dynamic coaching style focused on detailed punching and kicking techniques. He is highly friendly for beginners who wish to learn from scratch.",
    },
    // Real photo not yet confirmed; using branded placeholder (no fake portrait).
    photo: MEDIA.coaches.placeholder,
    certifications: [
      "Sertifikasi Pelatih Muay Thai Indonesia",
      "Sertifikasi Tinju Amatir Daerah",
    ],
    instagram: "https://www.instagram.com/blackant.academy",
  },
  {
    slug: "coach-bagus",
    name: "Coach Bagus",
    role: { id: "Grappling Coach", en: "Grappling Coach" },
    specialties: ["BJJ", "Submission Grappling", "Wrestling"],
    yearsExperience: 6,
    bio: {
      id: "Spesialis dalam takedown, kuncian, dan strategi pertarungan ground. Coach Bagus berfokus melatih member agar mampu menguasai teknik leverage secara efisien.",
      en: "Specialist in takedowns, submissions, and ground fighting strategy. Coach Bagus focuses on training members to master efficient leverage techniques.",
    },
    // Real photo not yet confirmed; using branded placeholder (no fake portrait).
    photo: MEDIA.coaches.placeholder,
    certifications: [
      "BJJ Blue Belt under Certified International Academy",
      "Wrestling Coach Certification",
    ],
    instagram: "https://www.instagram.com/blackant.academy",
  },
];
