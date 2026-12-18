import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ContactView } from "@/components/contact/contact-view";

export const metadata: Metadata = buildMetadata({
  title: "Kontak | Black Ant Academy",
  description:
    "Hubungi Black Ant Academy Sidoarjo. Lihat alamat, WhatsApp, Instagram, jam operasional, dan lokasi di peta.",
  path: "/contact",
  image: "/images/og-default.jpg",
});

export default function ContactPage() {
  return <ContactView />;
}
