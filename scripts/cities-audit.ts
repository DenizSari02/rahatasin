import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TURKEY_CITIES } from "@/data/turkey-cities";
import { getProvinceHubs } from "@/lib/hubs";
import { getCities } from "@/lib/locations";
import { getLocationMedia } from "@/lib/media";
import { getPlace } from "@/lib/places";
import { resolveDemand } from "@/lib/place-resolve";
import { getAllRoutes, getRouteBySlug } from "@/lib/routes";
import { buildHubSlug } from "@/lib/route-slug";

const REQUIRED_CITIES = [
  "adana",
  "adiyaman",
  "afyonkarahisar",
  "agri",
  "amasya",
  "ankara",
  "antalya",
  "artvin",
  "aydin",
  "balikesir",
  "bilecik",
  "bingol",
  "bitlis",
  "bolu",
  "burdur",
  "bursa",
  "canakkale",
  "cankiri",
  "corum",
  "denizli",
  "diyarbakir",
  "edirne",
  "elazig",
  "erzincan",
  "erzurum",
  "eskisehir",
  "gaziantep",
  "giresun",
  "gumushane",
  "hakkari",
  "hatay",
  "isparta",
  "mersin",
  "istanbul",
  "izmir",
  "kars",
  "kastamonu",
  "kayseri",
  "kirklareli",
  "kirsehir",
  "kocaeli",
  "konya",
  "kutahya",
  "malatya",
  "manisa",
  "kahramanmaras",
  "mardin",
  "mugla",
  "mus",
  "nevsehir",
  "nigde",
  "ordu",
  "rize",
  "sakarya",
  "samsun",
  "siirt",
  "sinop",
  "sivas",
  "tekirdag",
  "tokat",
  "trabzon",
  "tunceli",
  "sanliurfa",
  "usak",
  "van",
  "yozgat",
  "zonguldak",
  "aksaray",
  "bayburt",
  "karaman",
  "kirikkale",
  "batman",
  "sirnak",
  "bartin",
  "ardahan",
  "igdir",
  "yalova",
  "karabuk",
  "kilis",
  "osmaniye",
  "duzce",
] as const;

const DEMAND_PAIRS: Array<[string, string]> = [
  ["izmir", "istanbul"],
  ["istanbul", "ankara"],
  ["igdir", "istanbul"],
  ["igdir", "adana"],
  ["van", "antalya"],
  ["van", "bursa"],
  ["trabzon", "bursa"],
  ["trabzon", "ankara"],
  ["gaziantep", "ankara"],
  ["agri", "izmir"],
  ["agri", "antalya"],
  ["kars", "mugla"],
  ["igdir", "canakkale"],
];

function main() {
  const cities = getCities();
  const hubs = getProvinceHubs();
  const catalog = getAllRoutes().map((route) => route.slug);
  const citySlugs = new Set(cities.map((item) => item.slug));
  const hubSlugs = new Set(hubs.map((item) => item.location.slug));

  const missingCities = REQUIRED_CITIES.filter((slug) => !citySlugs.has(slug));
  const extraCities = cities.filter((item) => !REQUIRED_CITIES.includes(item.slug as (typeof REQUIRED_CITIES)[number]));
  const missingHubs = REQUIRED_CITIES.filter((slug) => !hubSlugs.has(slug));

  const photos = cities.map((city) => {
    const media = getLocationMedia(city);
    return { slug: city.slug, name: city.name, source: media.source, src: media.src };
  });
  const uniquePhotos = photos.filter((item) => item.source === "city").length;
  const fallbackPhotos = photos.filter((item) => item.source === "fallback").length;
  const regionPhotos = photos.filter((item) => item.source === "region").length;

  const demands = DEMAND_PAIRS.map(([from, to]) => {
    const resolved = resolveDemand(from, to, catalog);
    const is404 = !resolved;
    return {
      from,
      to,
      ok: Boolean(resolved),
      fallback: resolved?.fallback ?? "none",
      href: resolved?.href ?? null,
      catalogHit: Boolean(resolved?.catalogSlug && getRouteBySlug(resolved.catalogSlug)),
      would404: is404,
    };
  });

  const failed = [
    cities.length !== 81 ? `şehir sayısı ${cities.length}/81` : null,
    TURKEY_CITIES.length !== 81 ? `seçici il dizini ${TURKEY_CITIES.length}/81` : null,
    missingCities.length ? `eksik il: ${missingCities.join(", ")}` : null,
    missingHubs.length ? `eksik hub: ${missingHubs.join(", ")}` : null,
    extraCities.length ? `fazla il kaydı: ${extraCities.map((item) => item.slug).join(", ")}` : null,
    demands.some((item) => item.would404) ? "geçerli talep 404 üretir" : null,
    demands.some((item) => (item.href ?? "").startsWith("mailto:")) ? "mailto açılıyor" : null,
    demands.some((item) => (item.href ?? "").includes("/teklif")) ? "il çifti teklif formuna düşüyor" : null,
    !getPlace("igdir") ? "Iğdır yok" : null,
    !hubs.some((hub) => hub.slug === buildHubSlug("igdir")) ? "igdir-nakliyat yok" : null,
  ].filter(Boolean);

  const report = {
    generatedAt: new Date().toISOString(),
    cities: cities.length,
    required: REQUIRED_CITIES.length,
    hubs: hubs.length,
    indexableHubs: hubs.filter((hub) => hub.indexable).length,
    uniquePhotos,
    regionPhotos,
    fallbackPhotos,
    missingCities,
    missingHubs,
    demands,
    ok: failed.length === 0,
    failed,
  };

  const md = [
    "# Cities audit",
    "",
    `Oluşturulma: ${report.generatedAt}`,
    "",
    `- 81 il: **${cities.length}/81**`,
    `- Şehir hub sayfası: **${hubs.length}/81**`,
    `- Indexable hub: **${report.indexableHubs}**`,
    `- Benzersiz şehir fotoğrafı: **${uniquePhotos}**`,
    `- Bölge fallback fotoğraf: **${regionPhotos}**`,
    `- Genel fallback fotoğraf: **${fallbackPhotos}**`,
    `- Sonuç: **${report.ok ? "PASS" : "FAIL"}**`,
    "",
    "## Eksik iller",
    "",
    missingCities.length ? missingCities.map((slug) => `- ${slug}`).join("\n") : "- Yok",
    "",
    "## Eksik hub",
    "",
    missingHubs.length ? missingHubs.map((slug) => `- ${slug}`).join("\n") : "- Yok",
    "",
    "## Talep çözümleme (404 olmamalı)",
    "",
    ...demands.map(
      (item) =>
        `- ${item.from} → ${item.to}: ${item.ok ? item.fallback : "FAIL"} \`${item.href ?? "—"}\``,
    ),
    "",
    "## Fotoğraf kaynağı",
    "",
    ...photos
      .filter((item) => item.source !== "city")
      .map((item) => `- ${item.name}: ${item.source} (\`${item.src}\`)`),
    "",
  ].join("\n");

  mkdirSync(join(process.cwd(), "reports"), { recursive: true });
  writeFileSync(join(process.cwd(), "reports", "cities-audit.json"), JSON.stringify(report, null, 2), "utf8");
  writeFileSync(join(process.cwd(), "reports", "cities-audit.md"), md, "utf8");
  console.log(md);
  if (!report.ok) {
    console.error(`\nFAIL: ${failed.join(" | ")}`);
    process.exit(1);
  }
}

main();
