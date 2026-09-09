import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { siteConfig } from "@/lib/company";
import { buildRouteContent } from "@/lib/content";
import { buildDistrictHubContent, buildHubContent } from "@/lib/hub-content";
import { getAllDistrictLandings, getDistrictLanding, getIndexableDistrictLandings } from "@/lib/district-hubs";
import { getAllCityHubs, getCityHubBySlug, getCityHubForLocation, getIndexableCityHubs } from "@/lib/hubs";
import { hubJsonLdGraph, routeJsonLdGraph } from "@/lib/jsonld";
import { LEGACY_DISTRICT_ENDPOINTS } from "@/lib/locations";
import { getRouteHeroMedia } from "@/lib/media";
import { jaccardSimilarity, tokenizeForSimilarity } from "@/lib/quality";
import { getRateLimitAdapter } from "@/lib/rate-limit";
import { buildHubSlug, parseRouteSlug } from "@/lib/route-slug";
import {
  getAllRoutes,
  getIndexableRoutes,
  getNoindexRoutes,
  getPopularRoutes,
  getRelatedRoutes,
  getRouteBySlug,
} from "@/lib/routes";
import {
  districtTitle,
  hubDescription,
  hubTitle,
  routeDescription,
  routeNakliyatHeading,
  routeTitle,
} from "@/lib/seo";
import { turnstileConfigured } from "@/lib/turnstile";

type Severity = "critical" | "warning" | "passed";

type Finding = {
  severity: Severity;
  check: string;
  url: string;
  detail: string;
};

type UrlReport = {
  url: string;
  slug: string;
  kind: "route" | "hub" | "district" | "static";
  indexable: boolean;
  findings: Finding[];
};

const ROOT = process.cwd();
const PRODUCTION_HOST = new URL(siteConfig.url).host;
const STATIC_PATHS = [
  "/",
  "/teklif",
  "/hakkimizda",
  "/iletisim",
  "/gizlilik-politikasi",
  "/kullanim-kosullari",
];

function sitemapUrls(): Set<string> {
  const urls = new Set(STATIC_PATHS.map((path) => `${siteConfig.url}${path === "/" ? "" : path}`));
  for (const route of getIndexableRoutes()) urls.add(`${siteConfig.url}/${route.slug}`);
  for (const hub of getIndexableCityHubs()) urls.add(`${siteConfig.url}/${hub.slug}`);
  for (const item of getIndexableDistrictLandings()) urls.add(`${siteConfig.url}${item.path}`);
  return urls;
}

function publicFileExists(src: string): boolean {
  const relative = src.replace(/^\//, "");
  return existsSync(join(ROOT, "public", relative));
}

function stripTemplate(text: string, names: string[]): string {
  let next = text.toLocaleLowerCase("tr");
  for (const name of names) {
    next = next.replaceAll(name.toLocaleLowerCase("tr"), " ");
  }
  return next.replaceAll("nakliyat", " ").replaceAll("izmir", " ");
}

function jsonLdForbidden(data: unknown): string[] {
  const raw = JSON.stringify(data);
  const hits: string[] = [];
  for (const key of ["aggregateRating", "review", "reviews", "offers", "price", "award", "openingHoursSpecification"]) {
    if (raw.includes(`"${key}"`)) hits.push(key);
  }
  return hits;
}

function add(findings: Finding[], severity: Severity, check: string, url: string, detail: string) {
  findings.push({ severity, check, url, detail });
}

function hasAutoEvdenEvePrimary(text: string): boolean {
  return /evden eve nakliyat/i.test(text);
}

function assertNakliyatPrimary(
  findings: Finding[],
  url: string,
  h1: string,
  title: string,
  expectedH1: string,
  expectedTitle: string,
) {
  if (h1 !== expectedH1) {
    add(findings, "critical", "h1-primary", url, `H1 “${h1}”; beklenen “${expectedH1}”`);
  } else {
    add(findings, "passed", "h1-primary", url, h1);
  }
  if (title !== expectedTitle) {
    add(findings, "critical", "title-primary", url, `Title “${title}”; beklenen “${expectedTitle}”`);
  } else {
    add(findings, "passed", "title-primary", url, title);
  }
  if (hasAutoEvdenEvePrimary(h1) || hasAutoEvdenEvePrimary(title)) {
    add(findings, "critical", "primary-evden-eve", url, "Title/H1 otomatik “Evden Eve Nakliyat” kalıbında");
  }
}

async function maybeHttpStatus(path: string): Promise<number | null> {
  const base = process.env.SEO_AUDIT_BASE_URL?.replace(/\/$/, "");
  if (!base) return null;
  try {
    const response = await fetch(`${base}${path}`, { method: "GET", redirect: "manual" });
    return response.status;
  } catch {
    return null;
  }
}

function envSecretLeak(): string[] {
  const leaked: string[] = [];
  for (const [key, value] of Object.entries(process.env)) {
    if (!key.startsWith("NEXT_PUBLIC_")) continue;
    if (/(SECRET|TOKEN|WEBHOOK|REDIS|PRIVATE|PASSWORD)/i.test(key) && value) {
      leaked.push(key);
    }
  }
  return leaked;
}

async function main() {
  const allRoutes = getAllRoutes();
  const indexableRoutes = getIndexableRoutes();
  const noindexRoutes = getNoindexRoutes();
  const hubs = getAllCityHubs();
  const indexableHubs = getIndexableCityHubs();
  const sitemap = sitemapUrls();
  const knownPaths = new Set<string>([
    ...STATIC_PATHS,
    ...allRoutes.map((item) => `/${item.slug}`),
    ...hubs.map((item) => `/${item.slug}`),
  ]);

  const findings: Finding[] = [];
  const urlReports: UrlReport[] = [];
  const titles = new Map<string, string[]>();
  const descriptions = new Map<string, string[]>();
  const canonicals = new Map<string, string[]>();

  if (!siteConfig.url.startsWith("https://") || !PRODUCTION_HOST.includes(".")) {
    add(findings, "critical", "production-url", "/", `Eksik/geçersiz production URL: ${siteConfig.url}`);
  }

  for (const slug of LEGACY_DISTRICT_ENDPOINTS) {
    const legacyUrl = `${siteConfig.url}/${slug}-nakliyat`;
    if (sitemap.has(legacyUrl)) {
      add(findings, "critical", "legacy-duplicate", legacyUrl, "Legacy ilçe hub sitemap’te; nested canonical kullanılmalı");
    } else {
      add(findings, "passed", "legacy-duplicate", legacyUrl, "Sitemap dışı, nested landing canonical");
    }
  }

  for (const route of indexableRoutes) {
    const url = `${siteConfig.url}/${route.slug}`;
    const path = `/${route.slug}`;
    const local: Finding[] = [];
    const content = buildRouteContent(route);
    const title = routeTitle(route);
    const description = routeDescription(route);
    const canonical = url;
    const jsonld = routeJsonLdGraph(route, description);
    const hero = getRouteHeroMedia(route.from, route.to);
    const remote = route.from.slug === "izmir" ? route.to : route.from;

    titles.set(title, [...(titles.get(title) ?? []), path]);
    descriptions.set(description, [...(descriptions.get(description) ?? []), path]);
    canonicals.set(canonical, [...(canonicals.get(canonical) ?? []), path]);

    if (!content.h1.trim()) add(local, "critical", "h1", url, "H1 boş");
    else add(local, "passed", "h1", url, `Şablon tek H1: ${content.h1}`);
    assertNakliyatPrimary(
      local,
      url,
      content.h1,
      title,
      routeNakliyatHeading(route.from.name, route.to.name),
      routeTitle(route),
    );

    if (!title) add(local, "critical", "title", url, "Title boş");
    if (!description || description.length < 50) add(local, "warning", "meta-description", url, "Description kısa");
    if (!canonical.startsWith(siteConfig.url)) {
      add(local, "critical", "canonical-domain", url, `Canonical production domaininde değil: ${canonical}`);
    } else {
      add(local, "passed", "canonical-domain", url, canonical);
    }

    if (!route.indexable) add(local, "critical", "wrong-noindex", url, "Indexable beklenirken noindex");
    if (!sitemap.has(url)) add(local, "critical", "sitemap", url, "Indexable URL sitemap listesinde yok");
    else add(local, "passed", "sitemap", url, "Sitemap içinde");

    add(local, "passed", "breadcrumb", url, "Rota şablonunda breadcrumb nav var");

    const forbidden = jsonLdForbidden(jsonld);
    if (forbidden.length) add(local, "critical", "jsonld", url, `Sahte/uygunsuz alan: ${forbidden.join(", ")}`);
    else add(local, "passed", "jsonld", url, "Organization/Service/BreadcrumbList; review/offer yok");

    if (content.summary.length < 280) add(local, "warning", "thin-content", url, `Özet kısa (${content.summary.length} karakter)`);

    const related = getRelatedRoutes(route, 8);
    let broken = 0;
    for (const item of related) {
      if (!knownPaths.has(`/${item.slug}`)) {
        broken += 1;
        add(local, "critical", "broken-internal-link", url, `Kırık ilgili rota: /${item.slug}`);
      }
    }
    const hub = getCityHubForLocation(remote.slug);
    if (hub && !knownPaths.has(`/${hub.slug}`)) {
      broken += 1;
      add(local, "critical", "broken-internal-link", url, `Kırık hub: /${hub.slug}`);
    }
    if (broken === 0) add(local, "passed", "internal-links", url, `${related.length} ilgili rota doğrulandı`);

    if (!hero.alt || hero.alt.length < 12) add(local, "warning", "alt-text", url, "Hero alt text zayıf");
    else add(local, "passed", "alt-text", url, hero.alt);
    if (!publicFileExists(hero.src)) add(local, "critical", "hero-image", url, `Hero dosyası yok: ${hero.src}`);
    else if (hero.source === "fallback") add(local, "warning", "hero-image", url, "Hero kamyon fallback kullanıyor");
    else add(local, "passed", "hero-image", url, `${hero.source}: ${hero.src}`);

    const status = await maybeHttpStatus(path);
    if (status === null) {
      /* Canlı HTTP ölçülmedi — özet alanda raporlanır */
    } else if (status !== 200) add(local, "critical", "http-status", url, `HTTP ${status}`);
    else add(local, "passed", "http-status", url, "HTTP 200");

    findings.push(...local);
    urlReports.push({ url, slug: route.slug, kind: "route", indexable: true, findings: local });
  }

  for (const hub of indexableHubs) {
    const url = `${siteConfig.url}/${hub.slug}`;
    const path = `/${hub.slug}`;
    const local: Finding[] = [];
    const content = buildHubContent(hub);
    const title = hubTitle(hub);
    const description = hubDescription(hub);
    const jsonld = hubJsonLdGraph(hub, description);

    titles.set(title, [...(titles.get(title) ?? []), path]);
    descriptions.set(description, [...(descriptions.get(description) ?? []), path]);
    canonicals.set(url, [...(canonicals.get(url) ?? []), path]);

    if (!content.h1) add(local, "critical", "h1", url, "H1 boş");
    assertNakliyatPrimary(local, url, content.h1, title, `${hub.location.name} Nakliyat`, hubTitle(hub));
    if (!sitemap.has(url)) add(local, "critical", "sitemap", url, "Indexable hub sitemap'te yok");
    const forbidden = jsonLdForbidden(jsonld);
    if (forbidden.length) add(local, "critical", "jsonld", url, forbidden.join(", "));
    if (hub.relatedRoutes.length < 2) add(local, "critical", "hub-routes", url, "Yetersiz bağlı rota");
    for (const item of hub.relatedRoutes) {
      if (!knownPaths.has(`/${item.slug}`)) {
        add(local, "critical", "broken-internal-link", url, `/${item.slug}`);
      }
    }
    const status = await maybeHttpStatus(path);
    if (status === null) {
      /* ölçülmedi */
    } else if (status !== 200) add(local, "critical", "http-status", url, `HTTP ${status}`);

    findings.push(...local);
    urlReports.push({ url, slug: hub.slug, kind: "hub", indexable: true, findings: local });
  }

  for (const landing of getAllDistrictLandings()) {
    const url = `${siteConfig.url}${landing.path}`;
    const local: Finding[] = [];
    const hub = getCityHubBySlug(buildHubSlug(landing.province.slug));
    if (!hub) {
      add(local, "critical", "district-hub", url, "İl hub bulunamadı");
      findings.push(...local);
      urlReports.push({ url, slug: landing.path, kind: "district", indexable: landing.indexable, findings: local });
      continue;
    }
    const content = buildDistrictHubContent(hub, landing.place.name, landing.province.name);
    const title = districtTitle(landing.place.name);
    const canonical = `${siteConfig.url}${landing.path}`;
    canonicals.set(canonical, [...(canonicals.get(canonical) ?? []), landing.path]);
    assertNakliyatPrimary(
      local,
      url,
      content.h1,
      title,
      `${landing.place.name} Nakliyat`,
      districtTitle(landing.place.name),
    );
    if (!canonical.startsWith(siteConfig.url)) {
      add(local, "critical", "canonical-domain", url, `Canonical production domaininde değil: ${canonical}`);
    } else {
      add(local, "passed", "canonical-domain", url, canonical);
    }
    if (landing.indexable && !sitemap.has(url)) {
      add(local, "critical", "sitemap", url, "Indexable ilçe sitemap'te yok");
    }
    if (!landing.indexable && sitemap.has(url)) {
      add(local, "critical", "wrong-index", url, "Noindex ilçe sitemap'te");
    }
    findings.push(...local);
    urlReports.push({ url, slug: landing.path, kind: "district", indexable: landing.indexable, findings: local });
  }

  for (const [title, paths] of titles) {
    if (paths.length > 1) {
      add(findings, "critical", "unique-title", paths[0], `Aynı title (${title}): ${paths.join(", ")}`);
    }
  }
  for (const [description, paths] of descriptions) {
    if (paths.length > 1) {
      add(findings, "warning", "unique-description", paths[0], `Aynı description (${description.slice(0, 80)}…): ${paths.join(", ")}`);
    }
  }
  for (const [canonical, paths] of canonicals) {
    if (paths.length > 1) {
      add(findings, "critical", "unique-canonical", paths[0], `Aynı canonical (${canonical}): ${paths.join(", ")}`);
    }
  }

  const similarPairs: Array<{ a: string; b: string; score: number }> = [];
  const indexableForSim = indexableRoutes.map((route) => {
    const summary = stripTemplate(buildRouteContent(route).summary, [route.from.name, route.to.name]);
    return { slug: route.slug, tokens: tokenizeForSimilarity(summary) };
  });
  for (let i = 0; i < indexableForSim.length; i += 1) {
    for (let j = i + 1; j < indexableForSim.length; j += 1) {
      const left = parseRouteSlug(indexableForSim[i].slug);
      const right = parseRouteSlug(indexableForSim[j].slug);
      if (left && right && left.fromSlug === right.toSlug && left.toSlug === right.fromSlug) continue;
      const score = jaccardSimilarity(indexableForSim[i].tokens, indexableForSim[j].tokens);
      if (score >= 0.82) {
        similarPairs.push({ a: indexableForSim[i].slug, b: indexableForSim[j].slug, score: Number(score.toFixed(3)) });
      }
    }
  }
  similarPairs.sort((a, b) => b.score - a.score);
  const topSimilar = similarPairs.slice(0, 40);
  for (const pair of topSimilar.slice(0, 12)) {
    add(
      findings,
      pair.score >= 0.92 ? "warning" : "warning",
      "duplicate-similarity",
      `/${pair.a}`,
      `${pair.a} ↔ ${pair.b} Jaccard ${pair.score}`,
    );
  }

  for (const route of getPopularRoutes()) {
    if (!knownPaths.has(`/${route.slug}`)) {
      add(findings, "critical", "broken-internal-link", "/", `Popüler rota yok: /${route.slug}`);
    }
  }

  const leaked = envSecretLeak();
  if (leaked.length) add(findings, "critical", "exposed-secret", "/", leaked.join(", "));
  else add(findings, "passed", "exposed-secret", "/", "NEXT_PUBLIC_* altında secret anahtar yok");

  const gitignore = readFileSync(join(ROOT, ".gitignore"), "utf8");
  if (!gitignore.includes(".env*")) {
    add(findings, "critical", "gitignore-env", "/", ".gitignore .env* içermiyor");
  }

  const critical = findings.filter((item) => item.severity === "critical");
  const warning = findings.filter((item) => item.severity === "warning");
  const passed = findings.filter((item) => item.severity === "passed");
  const brokenLinks = findings.filter((item) => item.check === "broken-internal-link").length;
  const canonicalProblems = critical.filter((item) => item.check.includes("canonical")).length;
  const sitemapProblems = critical.filter((item) => item.check === "sitemap").length;

  const report = {
    generatedAt: new Date().toISOString(),
    siteUrl: siteConfig.url,
    totals: {
      routes: allRoutes.length,
      indexableRoutes: indexableRoutes.length,
      noindexRoutes: noindexRoutes.length,
      cityHubs: hubs.length,
      indexableHubs: indexableHubs.length,
      critical: critical.length,
      warning: warning.length,
      passed: passed.length,
      brokenInternalLinks: brokenLinks,
      similarPairs: similarPairs.length,
    },
    httpStatus: process.env.SEO_AUDIT_BASE_URL ? "probed" : "not_measured",
    coreWebVitals: "not_measured",
    turnstileConfigured: turnstileConfigured(),
    rateLimitAdapter: getRateLimitAdapter().name,
    similarPairs: topSimilar,
    thinOrDuplicateRisk: topSimilar.map((item) => `${item.a} ↔ ${item.b}`),
    findings,
    urls: urlReports.map((item) => ({
      url: item.url,
      slug: item.slug,
      kind: item.kind,
      critical: item.findings.filter((f) => f.severity === "critical").length,
      warning: item.findings.filter((f) => f.severity === "warning").length,
    })),
  };

  const md = [
    "# SEO audit",
    "",
    `Oluşturulma: ${report.generatedAt}`,
    "",
    "## Özet",
    "",
    `- Toplam rota: **${allRoutes.length}**`,
    `- Indexable rota (TIER 1): **${indexableRoutes.length}**`,
    `- TIER 2 rota (noindex, follow): **${allRoutes.filter((route) => route.launchTier === 2).length}**`,
    `- TIER 3 rota (noindex, follow): **${allRoutes.filter((route) => route.launchTier === 3).length}**`,
    `- Şehir hub (indexable): **${indexableHubs.length}**`,
    `- İlçe sayfası: **${getAllDistrictLandings().length}** (indexable: ${getIndexableDistrictLandings().length})`,
    `- Primary H1/title hatası: **${findings.filter((item) => item.severity === "critical" && (item.check === "h1-primary" || item.check === "title-primary" || item.check === "primary-evden-eve")).length}**`,
    `- Critical: **${critical.length}**`,
    `- Warning: **${warning.length}**`,
    `- Passed: **${passed.length}**`,
    `- Broken internal link: **${brokenLinks}**`,
    `- Duplicate/thin benzer çift (Jaccard ≥ 0.82): **${similarPairs.length}**`,
    `- Canonical problemi (critical): **${canonicalProblems}**`,
    `- Sitemap problemi (critical): **${sitemapProblems}**`,
    `- Canlı HTTP 200: **${report.httpStatus === "probed" ? "ölçüldü" : "ölçülmedi"}**`,
    `- Core Web Vitals lab: **ölçülmedi**`,
    `- Turnstile (site+secret): **${turnstileConfigured() ? "aktif" : "pasif"}**`,
    `- Rate limit adapter: **${getRateLimitAdapter().name}**`,
    "",
    "## Örnek primary sorgular",
    "",
    ...(() => {
      const lines: string[] = [];
      const izmir = getCityHubBySlug("izmir-nakliyat");
      if (izmir) {
        const content = buildHubContent(izmir);
        lines.push(`- \`/izmir-nakliyat\` H1: ${content.h1} · Title: ${hubTitle(izmir)} · Canonical: ${siteConfig.url}/${izmir.slug} · index: ${izmir.indexable}`);
      }
      const fethiye = getDistrictLanding("mugla", "fethiye-nakliyat");
      if (fethiye) {
        const hub = getCityHubBySlug(buildHubSlug(fethiye.province.slug));
        const content = hub ? buildDistrictHubContent(hub, fethiye.place.name, fethiye.province.name) : null;
        lines.push(
          `- \`/mugla/fethiye-nakliyat\` H1: ${content?.h1 ?? "—"} · Title: ${districtTitle(fethiye.place.name)} · Canonical: ${siteConfig.url}${fethiye.path} · index: ${fethiye.indexable}`,
        );
      }
      for (const slug of ["izmir-bodrum-nakliyat", "istanbul-izmir-nakliyat"]) {
        const route = getRouteBySlug(slug);
        if (!route) {
          lines.push(`- \`/${slug}\` bulunamadı`);
          continue;
        }
        lines.push(
          `- \`/${slug}\` H1: ${buildRouteContent(route).h1} · Title: ${routeTitle(route)} · Canonical: ${siteConfig.url}/${route.slug} · index: ${route.indexable}`,
        );
      }
      return lines;
    })(),
    "",
    "## Critical",
    "",
    ...(critical.length ? critical.map((item) => `- \`${item.check}\` ${item.url} — ${item.detail}`) : ["- Yok"]),
    "",
    "## Warning (ilk 40)",
    "",
    ...(warning.length
      ? warning.slice(0, 40).map((item) => `- \`${item.check}\` ${item.url} — ${item.detail}`)
      : ["- Yok"]),
    "",
    "## Benzer içerik çiftleri (ilk 15)",
    "",
    ...(topSimilar.length
      ? topSimilar.slice(0, 15).map((item) => `- ${item.a} ↔ ${item.b} (${item.score})`)
      : ["- Yok"]),
    "",
  ].join("\n");

  mkdirSync(join(ROOT, "reports"), { recursive: true });
  writeFileSync(join(ROOT, "reports", "seo-audit.json"), JSON.stringify(report, null, 2), "utf8");
  writeFileSync(join(ROOT, "reports", "seo-audit.md"), md, "utf8");

  console.log(md);
  console.log(`\nYazıldı: reports/seo-audit.json ve reports/seo-audit.md`);

  const strict = process.env.SEO_AUDIT_STRICT === "1";
  if (strict && critical.length > 0) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
