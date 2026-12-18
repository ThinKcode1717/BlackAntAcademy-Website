import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ChampionsView } from "@/components/champions/champions-view";

export const metadata: Metadata = buildMetadata({
  title: "Champions | Black Ant Academy",
  description:
    "Lihat atlet Black Ant Academy yang sudah bertanding dan membawa pulang medali. Dari latihan, sampai podium.",
  path: "/champions",
  image: "/images/og-default.jpg",
});

export default function ChampionsPage() {
  return <ChampionsView />;
}
