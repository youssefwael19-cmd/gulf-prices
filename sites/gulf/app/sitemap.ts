import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { phones, applianceCategories } from "@/data/prices";
import { guidePages } from "@/content";

export const dynamic = "force-static";

const PAGE_KARATS = [24, 22, 21, 18];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${SITE.url}${path}`;

  const staticPaths = [
    "/",
    "/gold/",
    "/gold/dubai/",
    "/gold/riyadh/",
    "/gold/kilo/",
    "/gold/used-gold/",
    "/gold/sell-gold/",
    "/gold/making-charges/",
    "/gold/gold-vs-dollar/",
    "/phones/",
    "/appliances/",
    "/about/",
    "/privacy/",
  ];

  const karatPaths = PAGE_KARATS.flatMap((k) => [
    `/gold/${k}-karat-uae/`,
    `/gold/${k}-karat-saudi/`,
  ]);

  const phonePaths = phones.map((p) => `/phones/${p.slug}/`);

  const appliancePaths = applianceCategories.flatMap((c) => [
    `/appliances/${c.slug}-uae/`,
    `/appliances/${c.slug}-saudi/`,
  ]);

  const guidePaths = guidePages.map((g) => `/${g.path}/`);

  return [...staticPaths, ...karatPaths, ...phonePaths, ...appliancePaths, ...guidePaths].map((path) => ({
    url: url(path),
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
