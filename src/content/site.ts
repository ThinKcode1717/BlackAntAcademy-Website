import type { SiteConfig } from "./types";

export const SITE: SiteConfig = {
  name: "Black Ant Academy",
  tagline: {
    id: "Akademi bela diri & kebugaran di Sidoarjo",
    en: "Martial arts & fitness academy in Sidoarjo",
  },
  description: {
    id: "Black Ant Academy adalah akademi bela diri dan kebugaran di Sidoarjo. Program Muay Thai, MMA, BJJ, Wushu Sanda, Boxing & Kickboxing, dan Functional Training untuk pemula hingga atlet.",
    en: "Black Ant Academy is a martial arts and fitness academy in Sidoarjo. Programs include Muay Thai, MMA, BJJ, Wushu Sanda, Boxing & Kickboxing, and Functional Training for beginners to athletes.",
  },
  address: {
    id: "Jl. Kavling DPR II No. 17, Sidoarjo, Jawa Timur",
    en: "Jl. Kavling DPR II No. 17, Sidoarjo, East Java, Indonesia",
  },
  phone: "+62 857-4518-6832",
  // Default WhatsApp number; runtime link builder also reads NEXT_PUBLIC_WA_NUMBER.
  whatsappNumber: "6285745186832",
  instagramUrl: "https://www.instagram.com/blackant.academy",
  instagramHandle: "@blackant.academy",
  map: {
    lat: -7.4406543,
    lng: 112.7151039,
    zoom: 16,
    googleMapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=-7.4406543,112.7151039",
  },
  socials: {
    instagram: "https://www.instagram.com/blackant.academy",
    whatsapp: "https://wa.me/6285745186832",
  },
  stats: {
    // Verifiable defaults only. Do not add unconfirmed claims (e.g. member count, years).
    programs: 6,
    coaches: 4,
  },
};
