import type { MetadataRoute } from "next";
import { PROGRAMS } from "@/content/programs";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/programs",
    "/schedule",
    "/membership",
    "/champions",
    "/trial",
    "/contact",
    "/coaches",
    "/gallery",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: new URL(route || "/", siteUrl).toString(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const programEntries: MetadataRoute.Sitemap = PROGRAMS.map((program) => ({
    url: new URL(`/programs/${program.slug}`, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...programEntries];
}
