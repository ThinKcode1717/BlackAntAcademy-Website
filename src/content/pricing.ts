import type { LocalizedString, PricingPlan } from "./types";

/**
 * Membership types from the latest owner price list (IG/WhatsApp).
 * Visit is intentionally NOT a membership card; it has its own section.
 */
export type MembershipGroup = {
  slug: "privat" | "umum" | "pelajar";
  name: LocalizedString;
  tagline: LocalizedString;
  plans: PricingPlan[];
};

const privat: PricingPlan[] = [
  {
    slug: "privat-5-sesi",
    name: { id: "Privat 5 Sesi", en: "Private 5 Sessions" },
    price: 1000000,
    currency: "IDR",
    unit: { id: "5 sesi", en: "5 sessions" },
    highlight: false,
    benefits: [
      { id: "5 sesi latihan privat", en: "5 private training sessions" },
      { id: "Latihan fokus bersama coach", en: "Focused coaching, one on one" },
      { id: "Jadwal disesuaikan dengan kamu", en: "Schedule arranged around you" },
      { id: "Cocok untuk target spesifik", en: "Good for specific goals" },
    ],
    ctaLabel: { id: "Tanya Privat", en: "Ask About Private" },
  },
  {
    slug: "privat-10-sesi",
    name: { id: "Privat 10 Sesi", en: "Private 10 Sessions" },
    price: 1800000,
    currency: "IDR",
    unit: { id: "10 sesi", en: "10 sessions" },
    highlight: true,
    benefits: [
      { id: "10 sesi latihan privat", en: "10 private training sessions" },
      { id: "Pendampingan teknik lebih intensif", en: "More intensive technique guidance" },
      { id: "Jadwal fleksibel", en: "Flexible scheduling" },
      { id: "Evaluasi progres berkala", en: "Periodic progress review" },
    ],
    ctaLabel: { id: "Tanya Privat", en: "Ask About Private" },
  },
];

const umum: PricingPlan[] = [
  {
    slug: "bronze-4-sesi",
    name: { id: "Bronze (4 Sesi)", en: "Bronze (4 Sessions)" },
    price: 325000,
    currency: "IDR",
    unit: { id: "per bulan", en: "per month" },
    highlight: false,
    benefits: [
      { id: "4 sesi latihan per bulan", en: "4 training sessions per month" },
      { id: "Kelas grup Black Ant Mixed Martial Art", en: "Black Ant Mixed Martial Art group class" },
      { id: "Cocok untuk mulai Rutin", en: "Good for starting a routine" },
      { id: "Tanya admin untuk jadwal", en: "Ask admin for class times" },
    ],
    ctaLabel: { id: "Daftar Sekarang", en: "Join Now" },
  },
  {
    slug: "silver-8-sesi",
    name: { id: "Silver (8 Sesi)", en: "Silver (8 Sessions)" },
    price: 425000,
    currency: "IDR",
    unit: { id: "per bulan", en: "per month" },
    highlight: true,
    benefits: [
      { id: "8 sesi latihan per bulan", en: "8 training sessions per month" },
      { id: "Kelas grup Black Ant Mixed Martial Art", en: "Black Ant Mixed Martial Art group class" },
      { id: "Cocok untuk latihan rutin mingguan", en: "Good for a consistent weekly routine" },
      { id: "Ada paket pelajar & privat", en: "Student and private packages available" },
    ],
    ctaLabel: { id: "Daftar Sekarang", en: "Join Now" },
  },
  {
    slug: "gold-1-bulan",
    name: { id: "Gold (1 Bulan)", en: "Gold (1 Month)" },
    price: 600000,
    currency: "IDR",
    unit: { id: "per bulan", en: "per month" },
    highlight: false,
    benefits: [
      { id: "Latihan 1 bulan penuh", en: "A full month of training" },
      { id: "Akses lebih leluasa", en: "More flexibility to train" },
      { id: "Cocok untuk yang mau konsisten", en: "Good for consistent training" },
      { id: "Tanya admin untuk diskon mahasiswa", en: "Ask admin about student discount" },
    ],
    ctaLabel: { id: "Pilih Gold", en: "Choose Gold" },
  },
];

const pelajar: PricingPlan[] = [
  {
    slug: "pelajar-4-sesi",
    name: { id: "Pelajar 4 Sesi", en: "Student 4 Sessions" },
    price: 250000,
    currency: "IDR",
    unit: { id: "per bulan", en: "per month" },
    highlight: false,
    benefits: [
      { id: "4 sesi latihan per bulan", en: "4 training sessions per month" },
      { id: "Harga khusus pelajar", en: "Special student price" },
      { id: "Cocok untuk jadwal sekolah", en: "Fits around school schedule" },
      { id: "Tanya admin untuk detail", en: "Ask admin for details" },
    ],
    ctaLabel: { id: "Daftar Sekarang", en: "Join Now" },
  },
  {
    slug: "pelajar-8-sesi",
    name: { id: "Pelajar 8 Sesi", en: "Student 8 Sessions" },
    price: 300000,
    currency: "IDR",
    unit: { id: "per bulan", en: "per month" },
    highlight: true,
    benefits: [
      { id: "8 sesi latihan per bulan", en: "8 training sessions per month" },
      { id: "Harga khusus pelajar", en: "Special student price" },
      { id: "Cocok untuk latihan rutin", en: "Good for regular training" },
      { id: "Tanya admin untuk detail", en: "Ask admin for details" },
    ],
    ctaLabel: { id: "Daftar Sekarang", en: "Join Now" },
  },
  {
    slug: "pelajar-1-bulan",
    name: { id: "Pelajar 1 Bulan Full", en: "Student Full Month" },
    price: 450000,
    currency: "IDR",
    unit: { id: "per bulan", en: "per month" },
    highlight: false,
    benefits: [
      { id: "Latihan 1 bulan penuh", en: "A full month of training" },
      { id: "Harga khusus pelajar", en: "Special student price" },
      { id: "Akses maksimal untuk pelajar", en: "Maximum access for students" },
      { id: "Tanya admin untuk detail", en: "Ask admin for details" },
    ],
    ctaLabel: { id: "Daftar Sekarang", en: "Join Now" },
  },
];

export const MEMBERSHIP_GROUPS: MembershipGroup[] = [
  {
    slug: "privat",
    name: { id: "Privat", en: "Private" },
    tagline: { id: "Latihan fokus satu lawan satu dengan coach.", en: "Focused one-on-one training with a coach." },
    plans: privat,
  },
  {
    slug: "umum",
    name: { id: "Umum", en: "Regular" },
    tagline: { id: "Paket kelas grup untuk semua orang.", en: "Group class packages for everyone." },
    plans: umum,
  },
  {
    slug: "pelajar",
    name: { id: "Pelajar", en: "Student" },
    tagline: { id: "Harga khusus untuk kamu yang masih sekolah.", en: "Special pricing for school students." },
    plans: pelajar,
  },
];

/** Visit is a single drop-in option, shown in its own section (not a membership card). */
export const VISIT_PLAN: PricingPlan = {
  slug: "visit",
  name: { id: "Visit / Drop-in", en: "Visit / Drop-in" },
  price: 100000,
  currency: "IDR",
  unit: { id: "per kunjungan", en: "per visit" },
  highlight: false,
  benefits: [
    { id: "1x datang latihan", en: "1 training visit" },
    { id: "Cocok buat coba kelas dulu", en: "Good for trying a class first" },
    { id: "Berlaku untuk kelas grup", en: "Valid for group classes" },
    { id: "Tanya admin untuk jadwal", en: "Ask admin for class times" },
  ],
  ctaLabel: { id: "Tanya Visit", en: "Ask About Visit" },
};

/** Extra notes shown in their own description block. */
export const MEMBERSHIP_NOTES = {
  studentDiscount: {
    id: "Mahasiswa dapat diskon 10%.",
    en: "University students get a 10% discount.",
  },
  registrationFee: {
    id: "Biaya pendaftaran: Rp 150.000.",
    en: "Registration fee: Rp 150,000.",
  },
  confirm: {
    id: "Harga dan ketentuan bisa dikonfirmasi ulang dengan admin.",
    en: "Prices and terms can be confirmed with our admin.",
  },
};

/** Home preview uses the 3 regular (umum) plans so the card count stays at 3. */
export const PRICING: PricingPlan[] = umum;
