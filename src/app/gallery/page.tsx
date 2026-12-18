import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { GalleryBrowser } from "@/components/gallery/gallery-browser";

export const metadata: Metadata = buildMetadata({
  title: "Galeri | Black Ant Academy",
  description:
    "Lihat dokumentasi latihan, suasana akademi, dan tim pelatih Black Ant Academy Sidoarjo.",
  path: "/gallery",
  image: "/images/og-default.jpg",
});

export default function GalleryPage() {
  return <GalleryBrowser />;
}
