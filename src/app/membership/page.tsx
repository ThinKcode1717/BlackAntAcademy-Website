import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata, stringifyJsonLd } from "@/lib/seo";
import { FAQ } from "@/content/faq";
import { MembershipView } from "@/components/membership/membership-view";

export const metadata: Metadata = buildMetadata({
  title: "Membership | Black Ant Academy",
  description:
    "Lihat paket membership Black Ant Academy Sidoarjo. Pilih paket latihan yang sesuai dan konsultasikan kebutuhanmu lewat WhatsApp.",
  path: "/membership",
  image: "/images/og-default.jpg",
});

export default function MembershipPage() {
  const faqJsonLd = buildFaqJsonLd(
    FAQ.map((item) => ({
      question: item.question.id,
      answer: item.answer.id,
    })),
  );
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Membership", path: "/membership" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(breadcrumbJsonLd) }}
      />
      <MembershipView />
    </>
  );
}
