/**
 * Real, locally-served image sources.
 * Source files live in /public/images (copied from project assets).
 * No remote placeholder image services.
 */
export const MEDIA = {
  hero: "/images/hero.jpg",
  logo: "/images/logo.png",
  programs: {
    muayThai: "/images/muay-thai.jpg",
    boxingKickboxing: "/images/kick-boxing.jpg",
    mma: "/images/mma.jpg",
    bjjGrappling: "/images/bjj.jpg",
    wushuSanda: "/images/wushu-sanda.png",
    functionalTraining: "/images/weight-lifting.jpg",
  },
  coaches: {
    gunawan: "/images/coach-gunawan.png",
    umi: "/images/coach-umi.png",
    placeholder: "/images/placeholders/coach-placeholder.svg",
  },
} as const;

export type Media = typeof MEDIA;
