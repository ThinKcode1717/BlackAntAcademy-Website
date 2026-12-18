export type Locale = "id" | "en";

export type LocalizedString = {
  id: string;
  en: string;
};

export type ProgramCategory = "striking" | "grappling" | "fitness";

export interface Program {
  slug: string;
  name: LocalizedString;
  shortDesc: LocalizedString;
  fullDesc: LocalizedString;
  category: ProgramCategory;
  level: string[];
  image: string;
  gallery: string[];
  relatedCoaches: string[];
  icon: string;
}

export interface Coach {
  slug: string;
  name: string;
  role: LocalizedString;
  specialties: string[];
  bio: LocalizedString;
  photo: string;
  yearsExperience: number;
  certifications: string[];
  instagram: string;
}

export type ScheduleDay =
  | "senin"
  | "selasa"
  | "rabu"
  | "kamis"
  | "jumat"
  | "sabtu"
  | "minggu";

export interface ScheduleItem {
  day: ScheduleDay;
  time: string;
  programSlug: string;
  coachSlug: string;
  level: string;
}

export interface PricingPlan {
  slug: string;
  name: LocalizedString;
  price: number;
  currency: "IDR";
  unit: LocalizedString;
  highlight: boolean;
  benefits: LocalizedString[];
  ctaLabel: LocalizedString;
}

export interface Testimonial {
  name: string;
  role: LocalizedString;
  quote: LocalizedString;
  photo: string;
  rating: number;
}

export interface BlogPost {
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString;
  date: string;
  category: string;
  image: string;
  author: string;
}

export interface FaqItem {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface SiteStats {
  programs: number;
  coaches: number;
  // Unconfirmed stats (e.g. members, years) intentionally omitted until verified.
}

export interface SiteConfig {
  name: string;
  tagline: LocalizedString;
  description: LocalizedString;
  address: LocalizedString;
  phone: string;
  whatsappNumber: string;
  instagramUrl: string;
  instagramHandle: string;
  map: {
    lat: number;
    lng: number;
    zoom: number;
    googleMapsUrl: string;
  };
  socials: {
    instagram: string;
    whatsapp: string;
  };
  stats: SiteStats;
}
