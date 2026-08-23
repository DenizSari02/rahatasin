import { siteConfig } from "@/lib/company";
import { getIndexableDistrictLandings } from "@/lib/district-hubs";
import { getIndexableCityHubs } from "@/lib/hubs";
import { getIndexableRoutes } from "@/lib/routes";
import { isPriorityHub, isPriorityRoute } from "@/lib/seo-priority";
import type { MetadataRoute } from "next";

/**
 * Sitemap lists only TIER 1 / indexable URLs for Google launch.
 * If route count later exceeds ~5_000, split into /sitemap-routes-N.xml
 * and a sitemap index — keep a single file until then.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: siteConfig.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/teklif`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/hakkimizda`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteConfig.url}/iletisim`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/gizlilik-politikasi`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteConfig.url}/kullanim-kosullari`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];

  const routes = getIndexableRoutes().map((route) => ({
    url: `${siteConfig.url}/${route.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: isPriorityRoute(route.slug) ? 0.9 : 0.8,
  }));

  const hubs = getIndexableCityHubs().map((hub) => ({
    url: `${siteConfig.url}/${hub.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: isPriorityHub(hub.location.slug) ? 0.85 : 0.75,
  }));

  const districts = getIndexableDistrictLandings().map((item) => ({
    url: `${siteConfig.url}${item.path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  return [...staticPages, ...hubs, ...districts, ...routes];
}
