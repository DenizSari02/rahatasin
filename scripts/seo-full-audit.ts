import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { routeBreadcrumbs } from "@/lib/breadcrumbs";
import { siteConfig } from "@/lib/company";
import { buildRouteContent } from "@/lib/content";
import { analyzeContentSimilarity, criticalIndexablePairs } from "@/lib/content-similarity";
import { scoreRouteDesign } from "@/lib/design-quality";
import { getIndexableDistrictLandings } from "@/lib/district-hubs";
import { getAllCityHubs, getIndexableCityHubs, missingPriorityHubs } from "@/lib/hubs";
import { hubJsonLdGraph, routeJsonLdGraph } from "@/lib/jsonld";
import { getRouteHeroMedia } from "@/lib/media";
import {
  getAllRoutes,
  getIndexableRoutes,
  getNoindexRoutes,
  getRelatedRoutes,
} from "@/lib/routes";
import { hubDescription, hubTitle, routeDescription, routeTitle } from "@/lib/seo";
import { scoreSeoCompleteness } from "@/lib/seo-completeness";
import { isPriorityRoute, priorityRoutes } from "@/lib/seo-priority";
import { loadSearchConsoleData } from "@/lib/search-console";

const ROOT = process.cwd();

function sitemapUrlSet(): Set<string> {
  const urls = new Set([
    siteConfig.url,
    `${siteConfig.url}/teklif`,
    `${siteConfig.url}/hakkimizda`,
    `${siteConfig.url}/iletisim`,
    `${siteConfig.url}/gizlilik-politikasi`,
    `${siteConfig.url}/kullanim-kosullari`,
  ]);
  for (const route of getIndexableRoutes()) urls.add(`${siteConfig.url}/${route.slug}`);
  for (const hub of getIndexableCityHubs()) urls.add(`${siteConfig.url}/${hub.slug}`);
  for (const item of getIndexableDistrictLandings()) urls.add(`${siteConfig.url}${item.path}`);
  return urls;
}

function main() {
  const allRoutes = getAllRoutes();
  const indexable = getIndexableRoutes();
  const noindex = getNoindexRoutes();
  const hubs = getAllCityHubs();
  const indexableHubs = getIndexableCityHubs();
  const sitemap = sitemapUrlSet();
  const known = new Set([
    ...allRoutes.map((item) => `/${item.slug}`),
    ...hubs.map((item) => `/${item.slug}`),
  ]);

  const titles = new Map<string, string[]>();
  const descriptions = new Map<string, string[]>();
  const completeness = allRoutes.map((route) => ({ route, seo: scoreSeoCompleteness(route) }));
  const similar = analyzeContentSimilarity(allRoutes);
  const criticalSimilar = criticalIndexablePairs(similar);

  let missingBreadcrumb = 0;
  let canonicalProblems = 0;
  let sitemapProblems = 0;
  let internalProblems = 0;
  let uniqueTitleDupes = 0;
  let uniqueDescDupes = 0;

  for (const route of allRoutes) {
    const title = routeTitle(route);
    const description = routeDescription(route);
    const crumbs = routeBreadcrumbs(route);
    const related = getRelatedRoutes(route, 8);
    const url = `${siteConfig.url}/${route.slug}`;
    const jsonld = JSON.stringify(routeJsonLdGraph(route, description, crumbs));

    titles.set(title, [...(titles.get(title) ?? []), route.slug]);
    descriptions.set(description, [...(descriptions.get(description) ?? []), route.slug]);

    if (crumbs.length < 2 || crumbs[0].path !== "/") missingBreadcrumb += 1;
    if (!jsonld.includes(`"${url}"`) && !jsonld.includes(url)) canonicalProblems += 1;
    if (route.indexable && !sitemap.has(url)) sitemapProblems += 1;
    for (const item of related) {
      if (!known.has(`/${item.slug}`)) internalProblems += 1;
    }
  }

  for (const hub of indexableHubs) {
    const url = `${siteConfig.url}/${hub.slug}`;
    if (!sitemap.has(url)) sitemapProblems += 1;
    const jsonld = JSON.stringify(hubJsonLdGraph(hub, hubDescription(hub)));
    if (!jsonld.includes(url)) canonicalProblems += 1;
    for (const item of hub.relatedRoutes) {
      if (!known.has(`/${item.slug}`)) internalProblems += 1;
    }
    titles.set(hubTitle(hub), [...(titles.get(hubTitle(hub)) ?? []), hub.slug]);
  }

  for (const paths of titles.values()) {
    if (paths.length > 1) uniqueTitleDupes += paths.length;
  }
  for (const paths of descriptions.values()) {
    if (paths.length > 1) uniqueDescDupes += paths.length;
  }

  const uniqueTitles = [...titles.keys()].filter((key) => (titles.get(key) ?? []).length === 1).length;
  const uniqueDescs = [...descriptions.keys()].filter((key) => (descriptions.get(key) ?? []).length === 1).length;
  const titleTotal = [...titles.values()].reduce((sum, items) => sum + items.length, 0);
  const descTotal = [...descriptions.values()].reduce((sum, items) => sum + items.length, 0);

  const avg =
    completeness.reduce((sum, item) => sum + item.seo.score, 0) / Math.max(1, completeness.length);
  const over90 = completeness.filter((item) => item.seo.score >= 90).length;
  const under70 = completeness.filter((item) => item.seo.score < 70).length;
  const visualComplete = allRoutes.filter((route) => {
    const content = buildRouteContent(route);
    const hero = getRouteHeroMedia(route.from, route.to);
    return scoreRouteDesign(route, content, hero).complete;
  }).length;

  const gsc = loadSearchConsoleData();
  const generatedAt = new Date().toISOString();

  const md = [
    "# SEO full audit",
    "",
    `Oluşturulma: ${generatedAt}`,
    "",
    "## Özet",
    "",
    `1. Toplam rota: **${allRoutes.length}**`,
    `2. Indexable rota (TIER 1): **${indexable.length}**`,
    `3. TIER 2 / TIER 3: **${allRoutes.filter((route) => route.launchTier === 2).length}** / **${allRoutes.filter((route) => route.launchTier === 3).length}**`,
    `4. Priority money route: **${priorityRoutes.length}** (${priorityRoutes.filter((slug) => getAllRoutes().some((route) => route.slug === slug)).length} kayıtlı)`,
    `5. Unique title oranı: **${titleTotal ? Math.round((uniqueTitles / titleTotal) * 100) : 0}%** (${uniqueTitleDupes} tekrar kaydı)`,
    `6. Unique description oranı: **${descTotal ? Math.round((uniqueDescs / descTotal) * 100) : 0}%** (${uniqueDescDupes} tekrar kaydı)`,
    `7. Critical content similarity: **${criticalSimilar.length}**`,
    `8. Internal link problemi: **${internalProblems}**`,
    `9. Eksik breadcrumb: **${missingBreadcrumb}**`,
    `10. Eksik/yanlış canonical (JSON-LD URL): **${canonicalProblems}**`,
    `11. Sitemap problemi: **${sitemapProblems}**`,
    `12. Ortalama SEO completeness: **${avg.toFixed(1)}/100**`,
    `13. 90+ completeness: **${over90}**`,
    `14. 70 altı completeness: **${under70}**`,
    `15. Search Console opportunity sistemi: **hazır** (${gsc.length ? `${gsc.length} satır yüklü` : "No Search Console data available"})`,
    `16. Hub sayfaları (indexable): **${indexableHubs.map((hub) => hub.slug).join(", ") || "yok"}**`,
    `17. Visual completeness: **${visualComplete}/${allRoutes.length}**`,
    `18. Priority hub eksiği: **${missingPriorityHubs().join(", ") || "yok"}**`,
    "",
    "## Notlar",
    "",
    "- Completeness Google sıralama skoru değildir.",
    "- CRITICAL benzer çiftler otomatik metinle doldurulmaz.",
    "- Bot trafik, cloaking, hidden text, sahte rating yok.",
    `- Priority slugs: ${priorityRoutes.join(", ")}`,
    `- Indexable priority: ${priorityRoutes.filter(isPriorityRoute).filter((slug) => indexable.some((route) => route.slug === slug)).join(", ")}`,
    "",
    "## 70 altı completeness",
    "",
    ...(under70
      ? completeness
          .filter((item) => item.seo.score < 70)
          .map((item) => `- \`/${item.route.slug}\` ${item.seo.score} eksik: ${item.seo.missing.join(", ")}`)
      : ["- Yok"]),
    "",
    "## CRITICAL similarity",
    "",
    ...(criticalSimilar.length
      ? criticalSimilar.map((item) => `- \`/${item.a}\` ↔ \`/${item.b}\` (${item.score})`)
      : ["- Yok"]),
    "",
    "## Tekrarlayan title (varsa)",
    "",
    ...(() => {
      const dupes = [...titles.entries()].filter(([, paths]) => paths.length > 1);
      return dupes.length
        ? dupes.slice(0, 20).map(([title, paths]) => `- ${title} → ${paths.join(", ")}`)
        : ["- Yok"];
    })(),
    "",
  ].join("\n");

  mkdirSync(join(ROOT, "reports"), { recursive: true });
  writeFileSync(join(ROOT, "reports", "seo-full-audit.md"), md, "utf8");
  writeFileSync(
    join(ROOT, "reports", "seo-full-audit.json"),
    JSON.stringify(
      {
        generatedAt,
        totals: {
          routes: allRoutes.length,
          indexable: indexable.length,
          noindex: noindex.length,
          priority: priorityRoutes.length,
          uniqueTitleRate: titleTotal ? uniqueTitles / titleTotal : 0,
          uniqueDescriptionRate: descTotal ? uniqueDescs / descTotal : 0,
          criticalSimilarity: criticalSimilar.length,
          internalProblems,
          missingBreadcrumb,
          canonicalProblems,
          sitemapProblems,
          avgCompleteness: Number(avg.toFixed(1)),
          over90,
          under70,
          gscRows: gsc.length,
          hubs: indexableHubs.map((hub) => hub.slug),
        },
      },
      null,
      2,
    ),
    "utf8",
  );

  console.log(md);
  console.log("\nYazıldı: reports/seo-full-audit.md");
}

main();
