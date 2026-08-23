import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DISTRICTS_BY_PROVINCE } from "@/data/turkey-districts";
import { getAllDistrictLandings, getDistrictLanding } from "@/lib/district-hubs";
import { getCities } from "@/lib/locations";
import { districtCount, districtLandingPath, getAllPlaces, getPlace, searchPlaces } from "@/lib/places";
import { resolveDemand } from "@/lib/place-resolve";
import { getAllRoutes } from "@/lib/routes";

const DISTRICT_DEMANDS: Array<[string, string, string, string]> = [
  ["d:izmir:bornova", "ankara", "izmir", "Bornova, İzmir"],
  ["d:izmir:karabaglar", "istanbul", "izmir", "Karabağlar, İzmir"],
  ["d:kocaeli:gebze", "izmir", "kocaeli", "Gebze, Kocaeli"],
  ["d:mugla:bodrum", "istanbul", "mugla", "Bodrum, Muğla"],
  ["d:igdir:tuzluca", "adana", "igdir", "Tuzluca, Iğdır"],
  ["d:istanbul:kadikoy", "antalya", "istanbul", "Kadıköy, İstanbul"],
  ["d:izmir:aliaga", "bursa", "izmir", "Aliağa, İzmir"],
];

const LANDING_PATHS = [
  "/izmir/karabaglar-nakliyat",
  "/izmir/bornova-nakliyat",
  "/istanbul/kadikoy-nakliyat",
  "/kocaeli/gebze-nakliyat",
  "/igdir/tuzluca-nakliyat",
  "/samsun/19-mayis-nakliyat",
];

function main() {
  const places = getAllPlaces();
  const districts = places.filter((place) => place.kind === "district");
  const cities = getCities();
  const catalog = getAllRoutes().map((route) => route.slug);
  const landings = getAllDistrictLandings();
  const landingPaths = new Set(landings.map((item) => item.path));
  const ids = districts.map((item) => item.id);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  const byKey = new Map<string, string[]>();
  for (const district of districts) {
    const key = `${district.provinceSlug}:${district.districtKey}`;
    byKey.set(key, [...(byKey.get(key) ?? []), district.id]);
  }
  const slugCollisions = [...byKey.entries()].filter(([, list]) => list.length > 1);

  const orphan = districts.filter((item) => !cities.some((city) => city.slug === item.provinceSlug));
  const missingProvinceLists = cities.filter((city) => !DISTRICTS_BY_PROVINCE[city.slug]);
  const missingLandings = districts.filter((item) => !landingPaths.has(districtLandingPath(item)));
  const unparsableLandings = landings.filter(
    (item) => !getDistrictLanding(item.place.provinceSlug, `${item.place.districtKey}-nakliyat`),
  );

  const searchChecks = [
    { q: "igd", expect: "igdir" },
    { q: "ığd", expect: "igdir" },
    { q: "igdir", expect: "igdir" },
    { q: "karabaglar", expect: "d:izmir:karabaglar" },
    { q: "bor", expect: "d:izmir:bornova" },
    { q: "geb", expect: "d:kocaeli:gebze" },
    { q: "tuz", expectName: "Tuzla" },
    { q: "tuzluca", expect: "d:igdir:tuzluca" },
  ].map((item) => {
    const hits = searchPlaces(item.q, 20);
    const ok =
      "expectName" in item
        ? hits.some((hit) => hit.name === item.expectName)
        : hits.some((hit) => hit.id === item.expect);
    return { q: item.q, ok, hits: hits.map((hit) => `${hit.name} — ${hit.provinceName}`) };
  });

  const landingChecks = LANDING_PATHS.map((path) => ({
    path,
    ok: landingPaths.has(path),
  }));

  const demands = DISTRICT_DEMANDS.map(([from, to, province, label]) => {
    const place = getPlace(from);
    const resolved = resolveDemand(from, to, catalog);
    return {
      from,
      to,
      label,
      provinceOk: place?.provinceSlug === province,
      originKept: resolved?.originLabel === label,
      href: resolved?.href ?? null,
      fallback: resolved?.fallback ?? "none",
      would404: !resolved,
    };
  });

  const failed = [
    orphan.length ? `province'siz ilçe: ${orphan.length}` : null,
    duplicateIds.length ? `duplicate id: ${[...new Set(duplicateIds)].join(", ")}` : null,
    slugCollisions.length ? `province içi slug çarpışması: ${slugCollisions.length}` : null,
    missingProvinceLists.length ? `ilçe listesi eksik il: ${missingProvinceLists.map((item) => item.slug).join(", ")}` : null,
    missingLandings.length ? `landing eksik: ${missingLandings.length}` : null,
    unparsableLandings.length ? `landing parse edilemedi: ${unparsableLandings.map((item) => item.path).join(", ")}` : null,
    searchChecks.some((item) => !item.ok) ? "arama kontrolü başarısız" : null,
    landingChecks.some((item) => !item.ok) ? "ilçe landing URL eksik" : null,
    demands.some((item) => !item.provinceOk || !item.originKept || item.would404) ? "ilçe talep çözümü başarısız" : null,
    demands.some((item) => (item.href ?? "").includes("/teklif") || (item.href ?? "").startsWith("mailto:"))
      ? "ilçe talebi form/mailto açıyor"
      : null,
    landings.length !== districts.length ? `landing ${landings.length} / ilçe ${districts.length}` : null,
    !getPlace("d:igdir:tuzluca") ? "Tuzluca yok" : null,
    !getPlace("d:izmir:bornova") ? "Bornova yok" : null,
  ].filter(Boolean);

  const report = {
    generatedAt: new Date().toISOString(),
    districtCount: districtCount(),
    landingCount: landings.length,
    cityCount: cities.length,
    duplicateIds: [...new Set(duplicateIds)],
    slugCollisions: slugCollisions.map(([key]) => key),
    orphan: orphan.map((item) => item.id),
    searchChecks,
    landingChecks,
    demands,
    ok: failed.length === 0,
    failed,
  };

  const md = [
    "# Districts audit",
    "",
    `Oluşturulma: ${report.generatedAt}`,
    "",
    `- İlçe sayısı (dataset): **${report.districtCount}**`,
    `- District landing URL: **${report.landingCount}**`,
    `- İl sayısı: **${cities.length}**`,
    `- Duplicate ID: **${report.duplicateIds.length}**`,
    `- Province içi slug çarpışması: **${slugCollisions.length}**`,
    `- Sonuç: **${report.ok ? "PASS" : "FAIL"}**`,
    "",
    "## Arama",
    "",
    ...searchChecks.map((item) => `- \`${item.q}\`: ${item.ok ? "PASS" : "FAIL"} → ${item.hits.slice(0, 5).join("; ")}`),
    "",
    "## Landing",
    "",
    ...landingChecks.map((item) => `- \`${item.path}\`: ${item.ok ? "PASS" : "FAIL"}`),
    "",
    "## İlçe talepleri",
    "",
    ...demands.map(
      (item) =>
        `- ${item.label} → ${item.to}: province ${item.provinceOk ? "ok" : "FAIL"}, label ${item.originKept ? "ok" : "FAIL"}, ${item.fallback} \`${item.href ?? "—"}\``,
    ),
    "",
  ].join("\n");

  mkdirSync(join(process.cwd(), "reports"), { recursive: true });
  writeFileSync(join(process.cwd(), "reports", "districts-audit.json"), JSON.stringify(report, null, 2), "utf8");
  writeFileSync(join(process.cwd(), "reports", "districts-audit.md"), md, "utf8");
  console.log(md);
  if (!report.ok) {
    console.error(`\nFAIL: ${failed.join(" | ")}`);
    process.exit(1);
  }
}

main();
