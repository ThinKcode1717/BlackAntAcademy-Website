import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildBreadcrumbJsonLd, buildMetadata, stringifyJsonLd } from "@/lib/seo";
import { PROGRAMS } from "@/content/programs";
import { ProgramDetailView } from "@/components/programs/program-detail-view";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = PROGRAMS.find((item) => item.slug === slug);

  if (!program) {
    return buildMetadata({
      title: "Program Tidak Ditemukan | Black Ant Academy",
      description: "Program yang Anda cari tidak ditemukan.",
      path: `/programs/${slug}`,
    });
  }

  return buildMetadata({
    title: `${program.name.id} | Black Ant Academy`,
    description: program.shortDesc.id,
    path: `/programs/${program.slug}`,
    image: program.image,
  });
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const program = PROGRAMS.find((item) => item.slug === slug);

  if (!program) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Program", path: "/programs" },
    { name: program.name.id, path: `/programs/${program.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(breadcrumbJsonLd) }}
      />
      <ProgramDetailView slug={program.slug} />
    </>
  );
}
