import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ScheduleBrowser } from "@/components/schedule/schedule-browser";

export const metadata: Metadata = buildMetadata({
  title: "Jadwal Kelas | Black Ant Academy",
  description:
    "Lihat jadwal kelas mingguan Black Ant Academy Sidoarjo untuk Muay Thai, MMA, BJJ, Boxing & Kickboxing, Wushu Sanda, dan Functional Training.",
  path: "/schedule",
  image: "/images/og-default.jpg",
});

export default function SchedulePage() {
  return <ScheduleBrowser />;
}
