import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { AboutView } from "@/components/about/about-view";

export const metadata: Metadata = buildMetadata({
  title: "Tentang Kami | Black Ant Academy",
  description:
    "Kenali Black Ant Academy Sidoarjo: cerita koloni, filosofi latihan, dan tim pelatih yang membimbing setiap sesi dengan teknik dan disiplin.",
  path: "/about",
  image: "/images/og-default.jpg",
});

export default function AboutPage() {
  return <AboutView />;
}
