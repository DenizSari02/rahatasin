import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TURKEY_CITIES } from "@/data/turkey-cities";
import { getAllDistrictLandings } from "@/lib/district-hubs";
import { getAllCityHubs } from "@/lib/hubs";
import { getAllPlaces } from "@/lib/places";
import { hrefLooksLikeEmail, resolveDemand } from "@/lib/place-resolve";
import { getAllProvincePairSlugs, getProvincePairFromSlug } from "@/lib/province-pairs";
import { getAllRoutes } from "@/lib/routes";
import { buildHubSlug } from "@/lib/route-slug";

function main() {
  const cities = TURKEY_CITIES;
  const hubs = getAllCityHubs();
  const landings = getAllDistrictLandings();
  const catalog = getAllRoutes().map((route) => route.slug);
  const pairSlugs = getAllProvincePairSlugs();
  const hubSlugs = new Set(hubs.map((hub) => hub.slug));
  const landingPaths = new Set(landings.map((item) => item.path));
  const places = getAllPlaces();

  const missingHubs = cities.filter((city) => !hubSlugs.has(buildHubSlug(city.slug)));
  const invalidPairs = pairSlugs.filter((slug) => !getProvincePairFromSlug(slug));
  const expectedPairs = cities.length * (cities.length - 1);

  const mailtoHits: string[] = [];
  const unresolved: string[] = [];
  const badHref: string[] = [];
  const teklifInterProvince: string[] = [];
  let pairCount = 0;
  let hubCount = 0;
  let quoteCount = 0;
  let catalogCount = 0;

  for (const from of places) {
    for (const to of places) {
      const resolved = resolveDemand(from.id, to.id, catalog);
      if (!resolved) {
        unresolved.push(`${from.id} → ${to.id}`);
        continue;
      }
      if (hrefLooksLikeEmail(resolved.href) || resolved.href.startsWith("mailto:")) {
        mailtoHits.push(`${from.id} → ${to.id} ${resolved.href}`);
      }
      if (!resolved.href.startsWith("/") || resolved.href.includes("://")) {
        badHref.push(`${from.id} → ${to.id} ${resolved.href}`);
      }
      if (from.provinceSlug !== to.provinceSlug && resolved.href.includes("/teklif")) {
        teklifInterProvince.push(`${from.id} → ${to.id} ${resolved.href}`);
      }
      if (resolved.fallback === "pair") pairCount += 1;
      else if (resolved.fallback === "hub") hubCount += 1;
      else if (resolved.fallback === "quote") quoteCount += 1;
      else catalogCount += 1;
    }
  }

  const igdirAdana = resolveDemand("igdir", "adana", catalog)?.href;
  const sample = {
    igdirAdana,
    tuzlucaAdana: resolveDemand("d:igdir:tuzluca", "adana", catalog)?.href,
    karabaglarIstanbul: resolveDemand("d:izmir:karabaglar", "istanbul", catalog)?.href,
    igdirIgdir: resolveDemand("igdir", "igdir", catalog)?.href,
    bornovaKarsiyaka: resolveDemand("d:izmir:bornova", "d:izmir:karsiyaka", catalog)?.href,
  };

  const failed = [
    cities.length !== 81 ? `il ${cities.length}/81` : null,
    pairSlugs.length !== expectedPairs ? `il çifti ${pairSlugs.length}/${expectedPairs}` : null,
    invalidPairs.length ? `geçersiz pair slug: ${invalidPairs.slice(0, 8).join(", ")}` : null,
    missingHubs.length ? `eksik hub: ${missingHubs.map((item) => item.slug).join(", ")}` : null,
    landings.length < 900 ? `ilçe landing ${landings.length}` : null,
    unresolved.length ? `çözülemeyen ${unresolved.length}` : null,
    mailtoHits.length ? `mailto ${mailtoHits.length}` : null,
    badHref.length ? `kötü href ${badHref.length}` : null,
    teklifInterProvince.length ? `iller arası teklif ${teklifInterProvince.length}` : null,
    igdirAdana !== "/igdir-adana-nakliyat" ? "Iğdır→Adana pair sayfası yok" : null,
  ].filter(Boolean);

  const report = {
    generatedAt: new Date().toISOString(),
    cities: cities.length,
    provincePairs: pairSlugs.length,
    expectedPairs,
    hubs: hubs.length,
    districtLandings: landings.length,
    placeCount: places.length,
    combinationCount: places.length * places.length,
    unresolved: unresolved.slice(0, 20),
    unresolvedCount: unresolved.length,
    mailtoHits: mailtoHits.slice(0, 20),
    mailtoCount: mailtoHits.length,
    teklifInterProvince: teklifInterProvince.slice(0, 20),
    teklifInterProvinceCount: teklifInterProvince.length,
    sample,
    fallbacks: { catalogCount, pairCount, hubCount, quoteCount },
    ok: failed.length === 0,
    failed,
  };

  const md = [
    "# Journey audit",
    "",
    `- 81 il: **${cities.length}/81**`,
    `- İl→il sayfa: **${pairSlugs.length}/${expectedPairs}**`,
    `- City hub: **${hubs.filter((hub) => hub.location.type === "city").length}**`,
    `- District landing: **${landings.length}**`,
    `- Tüm yer kombinasyonu: **${places.length * places.length}**`,
    `- Çözülemeyen: **${unresolved.length}**`,
    `- mailto: **${mailtoHits.length}**`,
    `- İller arası teklif: **${teklifInterProvince.length}**`,
    `- Sonuç: **${report.ok ? "PASS" : "FAIL"}**`,
    "",
    "## Örnekler",
    "",
    ...Object.entries(report.sample).map(([key, href]) => `- ${key}: \`${href}\``),
    "",
  ].join("\n");

  mkdirSync(join(process.cwd(), "reports"), { recursive: true });
  writeFileSync(join(process.cwd(), "reports", "journeys-audit.json"), JSON.stringify(report, null, 2), "utf8");
  writeFileSync(join(process.cwd(), "reports", "journeys-audit.md"), md, "utf8");
  const httpPaths = [
    ...[...hubSlugs].map((slug) => `/${slug}`),
    ...landingPaths,
    ...pairSlugs.map((slug) => `/${slug}`),
    "/teklif?origin=d%3Aizmir%3Abornova&destination=d%3Aizmir%3Akarsiyaka",
    "/igdir-adana-nakliyat?origin=d%3Aigdir%3Atuzluca&destination=adana",
  ];
  writeFileSync(
    join(process.cwd(), "reports", "journey-http-paths.json"),
    JSON.stringify({ generatedAt: report.generatedAt, paths: [...new Set(httpPaths)] }),
    "utf8",
  );
  console.log(md);
  if (!report.ok) {
    console.error(`\nFAIL: ${failed.join(" | ")}`);
    process.exit(1);
  }
}

main();
