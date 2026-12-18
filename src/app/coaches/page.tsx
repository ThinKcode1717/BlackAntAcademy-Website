import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CoachesGrid } from "@/components/coaches/coaches-grid";

export const metadata: Metadata = buildMetadata({
  title: "Pelatih | Black Ant Academy",
  description:
    "Kenali tim pelatih Black Ant Academy Sidoarjo. Pelatih berpengalaman untuk Muay Thai, MMA, BJJ, Boxing, Kickboxing, Wushu Sanda, dan Functional Training.",
  path: "/coaches",
  image: "/images/coach-gunawan.png",
});

export default function CoachesPage() {
  return <CoachesGrid />;
}
