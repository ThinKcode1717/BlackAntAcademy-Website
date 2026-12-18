import type { Metadata } from "next";
import { SITE } from "@/content/site";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const siteName = SITE.name;

/**
 * Stringify JSON-LD safely for inline <script> blocks:
 * escape "<" so embedded content can never break out of the script tag.
 */
export function stringifyJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const defaultTitle = "Black Ant Academy | Martial Arts & Fitness Sidoarjo";

export const defaultDescription =
  "Akademi bela diri dan kebugaran di Sidoarjo. Program Muay Thai, MMA, BJJ, Wushu Sanda, Boxing & Kickboxing, dan Functional Training untuk pemula hingga atlet.";

export const defaultOgImage = "/images/og-default.jpg";

type BuildMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  locale?: "id" | "en";
  type?: "website" | "article";
};

export function buildMetadata({
  title = defaultTitle,
  description = defaultDescription,
  path = "/",
  image = defaultOgImage,
  locale = "id",
  type = "website",
}: BuildMetadataInput = {}): Metadata {
  const url = new URL(path, siteUrl).toString();
  const imageUrl = new URL(image, siteUrl).toString();

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: locale === "id" ? "id_ID" : "en_US",
      type,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: SITE.name,
    description: SITE.description.id,
    url: siteUrl,
    telephone: SITE.phone,
    image: new URL("/images/hero.jpg", siteUrl).toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Kavling DPR II No. 17",
      addressLocality: "Sidoarjo",
      addressRegion: "Jawa Timur",
      postalCode: "61224",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.map.lat,
      longitude: SITE.map.lng,
    },
    sameAs: [SITE.instagramUrl],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}

export function buildFaqJsonLd(
  items: Array<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  authorName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    image: new URL(input.image, siteUrl).toString(),
    datePublished: input.datePublished,
    author: {
      "@type": "Person",
      name: input.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: new URL("/images/logo.png", siteUrl).toString(),
      },
    },
    mainEntityOfPage: new URL(input.path, siteUrl).toString(),
  };
}
