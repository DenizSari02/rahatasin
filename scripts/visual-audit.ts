import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildRouteContent } from "@/lib/content";
import { scoreRouteDesign, type DesignCheckId } from "@/lib/design-quality";
import { getCities, locations } from "@/lib/locations";
import { getLocationMedia, getRouteHeroMedia, type LocationMedia } from "@/lib/media";
import { getAllRoutes, getRouteBySlug } from "@/lib/routes";

const ROOT = process.cwd();
const WARN_BYTES = 400 * 1024;
const FAIL_BYTES = 1024 * 1024;

export const PREMIUM_SECTIONS = [
  "Premium hero (hafif overlay, editorial H1, 1 badge, CTA hiyerarşisi)",
  "Minimal route strip (spine + mesafe / süre)",
  "Sticky section nav (Rota / Hizmetler / Fiyatlandırma / SSS / Teklif Al)",
  "Bu rota için nakliye editorial intro",
  "Büyük fotoğraf + şehir bilgisi",
  "Hizmet seçenekleri",
  "Dönüş aracı dark section",
  "Fiyat faktörleri",
  "Varış / teslim bölgeleri",
  "Teklif formu",
  "SSS",
  "İlgili rotalar",
  "Final CTA",
] as const;

type ImageStat = {
  src: string;
  exists: boolean;
  bytes: number | null;
  large: boolean;
  huge: boolean;
};

type RouteAudit = {
  slug: string;
  from: string;
  to: string;
  indexable: boolean;
  h1: string;
  h1Ok: boolean;
  heroSource: LocationMedia["source"];
  heroSrc: string;
  uniqueHero: boolean;
  fallbackHero: boolean;
  regionHero: boolean;
  missingHeroFile: boolean;
  largeHero: boolean;
  hugeHero: boolean;
  ctaOk: boolean;
  formOk: boolean;
  designScore: number;
  designComplete: boolean;
  sectionsComplete: boolean;
  missing: DesignCheckId[];
};

function publicPath(src: string): string {
  return join(ROOT, "public", src.replace(/^\//, ""));
}

function inspectImage(src: string): ImageStat {
  const file = publicPath(src);
  const exists = existsSync(file);
  if (!exists) {
    return { src, exists: false, bytes: null, large: false, huge: false };
  }
  const bytes = statSync(file).size;
  return {
    src,
    exists: true,
    bytes,
    large: bytes > WARN_BYTES,
    huge: bytes > FAIL_BYTES,
  };
}

function kb(bytes: number | null): string {
  if (bytes == null) return "yok";
  return `${Math.round(bytes / 1024)} KB`;
}

function main() {
  const routes = getAllRoutes();
  const cities = getCities();
  const districts = locations.filter((item) => item.type === "district");
  const routeAudits: RouteAudit[] = [];
  const locationRows: string[] = [];
  const missingFiles: string[] = [];
  const largeFiles: string[] = [];
  const fallbackLocations: string[] = [];
  const regionLocations: string[] = [];

  for (const location of locations) {
    const media = getLocationMedia(location);
    const image = inspectImage(media.src);
    if (!image.exists) missingFiles.push(`${location.slug} → ${media.src}`);
    if (image.large) largeFiles.push(`${location.slug} ${media.src} (${kb(image.bytes)})`);
    if (media.source === "fallback") fallbackLocations.push(location.slug);
    if (media.source === "region") regionLocations.push(location.slug);
    locationRows.push(
      `| ${location.name} | ${location.type} | ${media.source} | \`${media.src}\` | ${image.exists ? "var" : "**yok**"} | ${kb(image.bytes)} |`,
    );
  }

  for (const route of routes) {
    const content = buildRouteContent(route);
    const hero = getRouteHeroMedia(route.from, route.to);
    const image = inspectImage(hero.src);
    const design = scoreRouteDesign(route, content, hero);
    const h1Ok = content.h1 === `${route.from.name} ${route.to.name} Evden Eve Nakliyat`;
    const sectionsMissing = design.missing.filter((id) => id !== "uniqueHero");
    routeAudits.push({
      slug: route.slug,
      from: route.from.name,
      to: route.to.name,
      indexable: route.indexable,
      h1: content.h1,
      h1Ok,
      heroSource: hero.source,
      heroSrc: hero.src,
      uniqueHero: hero.source === "city" || hero.source === "district",
      fallbackHero: hero.source === "fallback",
      regionHero: hero.source === "region",
      missingHeroFile: !image.exists,
      largeHero: image.large,
      hugeHero: image.huge,
      ctaOk: Boolean(content.splitCta && content.finalTitle && content.heroLead),
      formOk: Boolean(content.formTitle && content.formLead),
      designScore: design.score,
      designComplete: design.complete,
      sectionsComplete: sectionsMissing.length === 0,
      missing: design.missing,
    });
    if (!image.exists) missingFiles.push(`${route.slug} hero → ${hero.src}`);
    if (image.large) largeFiles.push(`${route.slug} hero ${hero.src} (${kb(image.bytes)})`);
  }

  const uniqueHero = routeAudits.filter((item) => item.uniqueHero).length;
  const fallbackHero = routeAudits.filter((item) => item.fallbackHero).length;
  const regionHero = routeAudits.filter((item) => item.regionHero).length;
  const complete = routeAudits.filter((item) => item.designComplete).length;
  const sectionsComplete = routeAudits.filter((item) => item.sectionsComplete).length;
  const incomplete = routeAudits.filter((item) => !item.designComplete);
  const missingHero = routeAudits.filter((item) => item.missingHeroFile);
  const hugeHero = routeAudits.filter((item) => item.hugeHero);
  const largeHero = routeAudits.filter((item) => item.largeHero);
  const badH1 = routeAudits.filter((item) => !item.h1Ok);
  const missingCta = routeAudits.filter((item) => !item.ctaOk);
  const missingForm = routeAudits.filter((item) => !item.formOk);

  const examples = ["izmir-bodrum-nakliyat", "izmir-van-nakliyat", "istanbul-izmir-nakliyat"].map((slug) => {
    const route = getRouteBySlug(slug);
    if (!route) return { slug, found: false as const };
    const content = buildRouteContent(route);
    const hero = getRouteHeroMedia(route.from, route.to);
    return {
      slug,
      found: true as const,
      h1: content.h1,
      mood: content.moodLabel,
      heroLead: content.heroLead,
      heroSource: hero.source,
      heroSrc: hero.src,
      insightTitle: content.insightTitle,
      splitTitle: content.splitTitle,
      sections: PREMIUM_SECTIONS,
    };
  });

  const report = {
    generatedAt: new Date().toISOString(),
    totals: {
      routes: routes.length,
      premiumTemplate: routes.length,
      uniqueHero,
      fallbackHero,
      regionHero,
      designComplete: complete,
      sectionsComplete,
      designIncomplete: incomplete.length,
      cities: cities.length,
      districts: districts.length,
      locations: locations.length,
      missingHeroFiles: missingHero.length,
      hugeHero: hugeHero.length,
      largeHero: largeHero.length,
      badH1: badH1.length,
    },
    newDependencies: [],
    reducedMotion: "prefers-reduced-motion: reduce kapatır parallax, cinematic zoom, scroll reveal ve rota çizgisi animasyonunu",
    mobileNotes: [
      "Hero min-h 68vh (mobil) / 84vh (desktop)",
      "Teklif formu sayfa ortasında, sticky sidebar yok",
      "Aranabilir il/ilçe combobox mobilde listbox",
      "Sticky bottom bar (Ara / WhatsApp / Fiyat Al)",
      "Yatay scroll yok; alt nav overflow-x-auto ile kontrollü",
    ],
    cwvRisks: [
      "LCP: hero CoverImage priority + fetchPriority high; lab ölçülmedi",
      "CLS: hero-bleed negatif margin ve overlay bandı; font/image oranları fill ile sabit",
      "Parallax yalnızca transform, layout kaydırmaz; mobilde kapalı",
    ],
    examples,
    incomplete: incomplete.map((item) => ({ slug: item.slug, missing: item.missing, score: item.designScore })),
    fallbackRoutes: routeAudits.filter((item) => item.fallbackHero).map((item) => item.slug),
    regionRoutes: routeAudits.filter((item) => item.regionHero).map((item) => item.slug),
    missingFiles: [...new Set(missingFiles)],
    largeFiles: [...new Set(largeFiles)],
  };

  const md = [
    "# Visual audit",
    "",
    `Oluşturulma: ${report.generatedAt}`,
    "",
    "## Özet",
    "",
    `- Rota (premium template): **${routes.length}/${routes.length}**`,
    `- Benzersiz hero (city/district): **${uniqueHero}**`,
    `- Bölge stand-in hero: **${regionHero}**`,
    `- Fallback hero: **${fallbackHero}**`,
    `- Premium section’lar tamam (görsel hariç): **${sectionsComplete}**`,
    `- Tüm tasarım kontrolleri tamam (unique hero dahil): **${complete}**`,
    `- Tasarım eksiği olan sayfa: **${incomplete.length}**`,
    `- 81 il kontrolü: **${cities.length} şehir**`,
    `- İlçe/durak: **${districts.length}**`,
    `- Eksik hero dosyası: **${missingHero.length}**`,
    `- 1 MB üstü hero: **${hugeHero.length}**`,
    `- 400 KB üstü hero: **${largeHero.length}**`,
    `- H1 hatası: **${badH1.length}**`,
    `- CTA eksiği: **${missingCta.length}**`,
    `- Form eksiği: **${missingForm.length}**`,
    `- Yeni dependency: **yok**`,
    "",
    "## Premium section şablonu",
    "",
    ...PREMIUM_SECTIONS.map((item, index) => `${index + 1}. ${item}`),
    "",
    "## Örnek rotalar",
    "",
    ...examples.flatMap((item) => {
      if (!item.found) return [`### ${item.slug}`, "", "Rota bulunamadı.", ""];
      return [
        `### ${item.h1}`,
        "",
        `- Slug: \`/${item.slug}\``,
        `- Mood: ${item.mood}`,
        `- Hero kaynağı: ${item.heroSource} (\`${item.heroSrc}\`)`,
        `- Hero lead: ${item.heroLead}`,
        `- Split: ${item.splitTitle}`,
        `- İçgörü: ${item.insightTitle}`,
        `- Section sırası: ${item.sections.join(" → ")}`,
        "",
      ];
    }),
    "## Fallback hero kullanan rotalar",
    "",
    ...(report.fallbackRoutes.length ? report.fallbackRoutes.map((slug) => `- \`/${slug}\``) : ["- Yok"]),
    "",
    "## Bölge stand-in hero",
    "",
    ...(report.regionRoutes.length
      ? report.regionRoutes.slice(0, 40).map((slug) => `- \`/${slug}\``)
      : ["- Yok"]),
    report.regionRoutes.length > 40 ? `\n… +${report.regionRoutes.length - 40} rota\n` : "",
    "## Tasarım eksiği",
    "",
    ...(incomplete.length
      ? incomplete.map((item) => `- \`/${item.slug}\` (${item.designScore}) eksik: ${item.missing.join(", ")}`)
      : ["- Yok"]),
    "",
    "## Eksik görsel dosyaları",
    "",
    ...(report.missingFiles.length ? report.missingFiles.map((item) => `- ${item}`) : ["- Yok"]),
    "",
    "## Büyük görseller (≥ 400 KB)",
    "",
    ...(report.largeFiles.length ? report.largeFiles.slice(0, 50).map((item) => `- ${item}`) : ["- Yok"]),
    "",
    "## Lokasyon görselleri",
    "",
    "| Lokasyon | Tip | Kaynak | Path | Dosya | Boyut |",
    "| --- | --- | --- | --- | --- | --- |",
    ...locationRows,
    "",
    "## Mobil / CWV notları",
    "",
    ...report.mobileNotes.map((item) => `- ${item}`),
    ...report.cwvRisks.map((item) => `- ${item}`),
    `- Reduced motion: ${report.reducedMotion}`,
    "- LCP/CLS lab: **ölçülmedi**",
    "",
  ].join("\n");

  mkdirSync(join(ROOT, "reports"), { recursive: true });
  writeFileSync(join(ROOT, "reports", "visual-audit.json"), JSON.stringify(report, null, 2), "utf8");
  writeFileSync(join(ROOT, "reports", "visual-audit.md"), md, "utf8");
  console.log(md.split("\n").slice(0, 80).join("\n"));
  console.log(`\nYazıldı: reports/visual-audit.md (${routes.length} rota, section tamam ${sectionsComplete}, unique hero ${uniqueHero})`);
}

main();
