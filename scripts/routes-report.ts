import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { scoreSeoCompleteness } from "@/lib/seo-completeness";
import { getCities, isLegacyIzmirPair, LEGACY_DISTRICT_ENDPOINTS } from "@/lib/locations";
import { theoreticalCombinationCount } from "@/lib/route-catalog";
import { getAllRoutes, getIndexableRoutes, getNoindexRoutes, type RouteRecord } from "@/lib/routes";
import { isPriorityRoute } from "@/lib/seo-priority";
import { getHub } from "@/lib/locations";

const ROOT = process.cwd();

function pairType(route: RouteRecord): "pp" | "pd" | "dp" | "dd" {
  const a = route.from.type === "city" ? "p" : "d";
  const b = route.to.type === "city" ? "p" : "d";
  if (a === "p" && b === "p") return "pp";
  if (a === "p" && b === "d") return "pd";
  if (a === "d" && b === "p") return "dp";
  return "dd";
}

function expectedLegacySlugs(): string[] {
  const hub = getHub();
  const slugs: string[] = [];
  for (const city of getCities()) {
    if (city.slug === hub.slug) continue;
    slugs.push(`${hub.slug}-${city.slug}-nakliyat`, `${city.slug}-${hub.slug}-nakliyat`);
  }
  for (const district of LEGACY_DISTRICT_ENDPOINTS) {
    slugs.push(`${hub.slug}-${district}-nakliyat`, `${district}-${hub.slug}-nakliyat`);
  }
  return slugs;
}

function main() {
  const all = getAllRoutes();
  const indexable = getIndexableRoutes();
  const noindex = getNoindexRoutes();
  const theoretical = theoreticalCombinationCount();
  const byType = { pp: 0, pd: 0, dp: 0, dd: 0 };
  for (const route of all) byType[pairType(route)] += 1;

  const legacyExpected = expectedLegacySlugs();
  const catalogSet = new Set(all.map((item) => item.slug));
  const missingLegacy = legacyExpected.filter((slug) => !catalogSet.has(slug));
  const legacyPresent = legacyExpected.length - missingLegacy.length;

  const newRoutes = all.filter((route) => !isLegacyIzmirPair(route.from, route.to));
  const newCityCity = newRoutes.filter((route) => pairType(route) === "pp");
  const newDistrict = newRoutes.filter((route) => pairType(route) !== "pp");

  const priorityCount = all.filter((route) => isPriorityRoute(route.slug) || route.priority >= 90).length;
  const quality90 = all.filter((route) => route.qualityScore >= 90).length;

  const topOpportunity = [...all]
    .sort((a, b) => b.opportunityScore - a.opportunityScore || b.qualityScore - a.qualityScore)
    .slice(0, 30);

  const thin: Array<{ slug: string; missing: string }> = [];
  for (const route of all) {
    const completeness = scoreSeoCompleteness(route);
    if (completeness.missing.length > 0) {
      thin.push({ slug: route.slug, missing: completeness.missing.join(", ") });
    }
  }

  const lines = [
    "# Rota kataloğu raporu",
    "",
    `Tarih: ${new Date().toISOString().slice(0, 10)}`,
    "",
    "## Ölçek",
    "",
    `- Mevcut endpoint cartesian (n×(n-1)): **${theoretical}**`,
    `- Aktif (SSG) rota: **${all.length}**`,
    `- Indexable: **${indexable.length}**`,
    `- Noindex: **${noindex.length}**`,
    "",
    "## Tip dağılımı (aktif)",
    "",
    `- Province → province: **${byType.pp}**`,
    `- Province → district: **${byType.pd}**`,
    `- District → province: **${byType.dp}**`,
    `- District → district: **${byType.dd}**`,
    `- Priority / yüksek öncelik: **${priorityCount}**`,
    "",
    "## Legacy İzmir URL’leri",
    "",
    `- Beklenen 174: **${legacyExpected.length}**`,
    `- Katalogda korunan: **${legacyPresent}**`,
    `- Eksik: **${missingLegacy.length}**${missingLegacy.length ? ` (${missingLegacy.join(", ")})` : ""}`,
    "",
    "## Yeni eklenen (İzmir legacy dışı)",
    "",
    `- Yeni şehir-şehir: **${newCityCity.length}**`,
    `- Yeni ilçe içeren: **${newDistrict.length}**`,
    "",
    "## Kalite",
    "",
    `- Quality 90+: **${quality90}**`,
    `- Eksik içerik / completeness açığı: **${thin.length}**`,
    "",
    "## En yüksek opportunity score (30)",
    "",
    "| # | Rota | Opportunity | Quality | Index |",
    "|---|------|-------------|---------|-------|",
    ...topOpportunity.map(
      (route, index) =>
        `| ${index + 1} | ${route.slug} | ${route.opportunityScore} | ${route.qualityScore} | ${route.indexable ? "index" : "noindex"} |`,
    ),
    "",
    thin.length
      ? [
          "## Eksik içerikli rotalar",
          "",
          ...thin.slice(0, 80).map((item) => `- \`${item.slug}\`: ${item.missing}`),
          thin.length > 80 ? `- … +${thin.length - 80} rota` : "",
        ]
          .filter(Boolean)
          .join("\n")
      : "## Eksik içerikli rotalar\n\nYok.",
    "",
  ];

  const outDir = join(ROOT, "reports");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "routes-report.md"), `${lines.join("\n")}\n`, "utf8");
  console.log(`Wrote reports/routes-report.md (${all.length} active, ${indexable.length} indexable)`);
}

main();
