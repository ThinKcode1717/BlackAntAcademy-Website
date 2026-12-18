import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ProgramsBrowser } from "@/components/programs/programs-browser";

export const metadata: Metadata = buildMetadata({
  title: "Program Latihan | Black Ant Academy",
  description:
    "Jelajahi program Muay Thai, MMA, BJJ, Boxing & Kickboxing, Wushu Sanda, dan Functional Training di Black Ant Academy Sidoarjo.",
  path: "/programs",
  image: "/images/og-default.jpg",
});

export default function ProgramsPage() {
  return <ProgramsBrowser />;
}
