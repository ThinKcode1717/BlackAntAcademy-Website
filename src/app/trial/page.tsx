import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { TrialView } from "@/components/trial/trial-view";

export const metadata: Metadata = buildMetadata({
  title: "Daftar Kelas Trial | Black Ant Academy",
  description:
    "Daftar atau tanya jadwal kelas trial di Black Ant Academy Sidoarjo. Isi form, lalu admin akan membantu konfirmasi via WhatsApp.",
  path: "/trial",
  image: "/images/og-default.jpg",
});

export default function TrialPage() {
  return <TrialView />;
}
