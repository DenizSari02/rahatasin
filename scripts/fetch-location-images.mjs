/**
 * Download location-verified, commercially licensed photos from Wikimedia Commons,
 * convert to WebP, and write src/data/image-sources.ts
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { CITIES, DISTRICTS, REGIONS, SHARED } from "./location-image-targets.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const UA = "RahaTasinImageBot/1.0 (https://www.nextaplojistik.com; licensed-location-images)";
const API = "https://commons.wikimedia.org/w/api.php";

const REJECT_TITLE =
  /map|locator|coat of arms|flag|seal|logo|diagram|svg|banner of|blank |wikidata|icon|photosphere|signature|collage|montage|bird|emberiza|saxicola|apple|elma |flower|insect|chart no|admiralty|satellite|iss\d|ağrı dağı|agri dagi|mount ararat|stables|adnan menderes airport|wikispecies|taxon|close[- ]up/i;

const SHORT_SLUGS = new Set(["van", "ordu", "kars", "rize", "mus", "usak", "igdir", "kilis", "sinop", "bolu", "buca"]);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalize(value) {
  return String(value || "")
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("i̇", "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ş", "s")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c");
}

function stripHtml(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function commercialLicense(shortName, license) {
  const text = `${shortName || ""} ${license || ""}`.toLowerCase();
  if (!text.trim()) return false;
  if (text.includes("nc") || text.includes("noncommercial") || text.includes("non-commercial")) return false;
  if (text.includes("fair use") || text.includes("copyrighted, all rights")) return false;
  if (text.includes("cc0") || text.includes("public domain") || text.includes("pd-") || text.includes("cc-zero")) {
    return true;
  }
  if (text.includes("cc-by") || text.includes("cc by") || text.includes("attribution")) return true;
  return false;
}

function inBbox(lat, lon, target) {
  if (!target.lat || lat == null || lon == null) return null;
  const dlat = Math.abs(lat - target.lat);
  const dlon = Math.abs(lon - target.lon);
  return dlat <= target.r && dlon <= target.r;
}

function inTurkey(lat, lon) {
  return lat >= 35.8 && lat <= 42.4 && lon >= 25.6 && lon <= 44.9;
}

function categoryHit(categories, tokens, slug) {
  const cats = String(categories || "")
    .split("|")
    .map((item) => normalize(item).trim());
  return tokens.some((token) => {
    const n = normalize(token);
    if (n.length < 4 || SHORT_SLUGS.has(slug)) {
      return cats.some(
        (cat) =>
          cat === n ||
          cat.startsWith(`${n} `) ||
          cat.startsWith(`${n},`) ||
          cat === `views of ${n}` ||
          cat.startsWith(`views of ${n}`) ||
          cat.startsWith(`${n} province`) ||
          cat.includes(`${n}, turkey`) ||
          cat.includes(`${n}, turkiye`),
      );
    }
    return cats.some((cat) => cat.includes(n));
  });
}

function textHit(text, tokens, slug) {
  const n = normalize(text);
  return tokens.some((token) => {
    const t = normalize(token);
    if (t.length < 4 || SHORT_SLUGS.has(slug)) {
      return (
        n.includes(`${t} turkey`) ||
        n.includes(`${t} turkiye`) ||
        n.includes(`of ${t}`) ||
        n.includes(`${t},`) ||
        n.includes(` ${t} `) ||
        n.startsWith(`${t} `)
      );
    }
    return n.includes(t);
  });
}

async function wiki(params) {
  const url = new URL(API);
  url.search = new URLSearchParams({ format: "json", origin: "*", ...params }).toString();
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (res.status === 429) {
    await sleep(4000);
    return wiki(params);
  }
  if (!res.ok) throw new Error(`Commons API ${res.status}`);
  return res.json();
}

async function searchFiles(query, limit = 12) {
  const data = await wiki({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrnamespace: "6",
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|size|extmetadata|mime",
    iiurlwidth: "1920",
  });
  return Object.values(data.query?.pages || {});
}

function scorePage(page, target) {
  const info = page.imageinfo?.[0];
  if (!info) return { score: -1, reason: "noinfo" };
  const title = page.title || "";
  if (REJECT_TITLE.test(title)) return { score: -1, reason: "title" };
  const mime = info.mime || "";
  if (!["image/jpeg", "image/png", "image/webp"].includes(mime)) return { score: -1, reason: "mime" };
  const width = info.width || 0;
  const height = info.height || 0;
  if (width < 1600 && height < 1600) return { score: -1, reason: "small" };
  const meta = info.extmetadata || {};
  const licenseShort = meta.LicenseShortName?.value || "";
  const license = meta.License?.value || "";
  if (!commercialLicense(licenseShort, license)) return { score: -1, reason: "license" };

  const categories = meta.Categories?.value || "";
  const description = stripHtml(meta.ImageDescription?.value || "");
  const lat = meta.GPSLatitude?.value ? Number(meta.GPSLatitude.value) : null;
  const lon = meta.GPSLongitude?.value ? Number(meta.GPSLongitude.value) : null;
  const base = {
    info,
    title,
    licenseShort: licenseShort || license,
    artist: stripHtml(meta.Artist?.value || meta.Credit?.value || "Unknown"),
    description,
    lat,
    lon,
  };

  if (target.skipLocation) {
    let score = 20;
    if (width >= 1600 && width >= height) score += 25;
    if (width / Math.max(height, 1) >= 1.3) score += 12;
    return { score, verified: false, gpsOk: null, catOk: false, descOk: false, ...base };
  }

  const turkeyHint =
    (lat != null && lon != null && inTurkey(lat, lon)) ||
    normalize(`${title} ${description} ${categories}`).includes("turkey") ||
    normalize(`${title} ${description} ${categories}`).includes("turkiye");
  if (!turkeyHint) return { score: -1, reason: "not-turkey" };

  const gpsOk = lat != null && lon != null ? inBbox(lat, lon, target) : null;
  if (target.lat && gpsOk === false) return { score: -1, reason: "gps-wrong-city" };

  const catOk = categoryHit(categories, target.tokens, target.slug);
  const descOk = textHit(`${title} ${description}`, target.tokens, target.slug);
  if (!catOk && !descOk && gpsOk !== true) return { score: -1, reason: "unverified" };

  let score = 10;
  if (width >= 1600 && width >= height) score += 25;
  else if (height >= 1600) score += 8;
  if (width / Math.max(height, 1) >= 1.3) score += 12;
  if (catOk) score += 35;
  if (descOk) score += 18;
  if (gpsOk === true) score += 30;
  if ((meta.Assessments?.value || "").includes("quality") || (meta.Assessments?.value || "").includes("featured")) {
    score += 8;
  }
  const verified = Boolean(catOk || gpsOk === true || (descOk && gpsOk !== false));
  return { score, verified, gpsOk, catOk, descOk, ...base };
}

async function downloadBuffer(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`download ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function toWebp(buf, destAbs) {
  fs.mkdirSync(path.dirname(destAbs), { recursive: true });
  await sharp(buf)
    .rotate()
    .resize({
      width: 1920,
      height: 1080,
      fit: "cover",
      position: "centre",
      withoutEnlargement: true,
    })
    .webp({ quality: 80, effort: 4 })
    .toFile(destAbs);
}

function recordFromCandidate(target, kind, publicPath, candidate, originalUrl) {
  return {
    slug: target.slug,
    kind,
    name: target.name,
    provinceSlug: target.province || undefined,
    file: publicPath,
    originalSource: candidate.info.descriptionurl || originalUrl,
    provider: "wikimedia",
    photographer: candidate.artist || "Unknown",
    license: candidate.licenseShort,
    attributionRequired: !/cc0|public domain/i.test(candidate.licenseShort),
    verifiedLocation: candidate.verified === true,
    notes: candidate.description?.slice(0, 180) || candidate.title,
  };
}

async function pickAndSave(target, kind, destRel) {
  const destAbs = path.join(PUBLIC, destRel.replace(/^\//, "").replaceAll("/", path.sep));
  const publicPath = destRel.startsWith("/") ? destRel : `/${destRel}`;
  const queries = target.queries || [`${target.name} Turkey`];
  let best = null;

  for (const query of queries) {
    await sleep(280);
    let pages = [];
    try {
      pages = await searchFiles(query, 14);
    } catch (error) {
      console.warn(`search fail ${target.slug} "${query}":`, error.message);
      continue;
    }
    for (const page of pages) {
      const scored = scorePage(page, target);
      if (scored.score < 0) continue;
      if (!best || scored.score > best.score) best = scored;
    }
    if (best && (target.skipLocation ? best.score >= 40 : best.score >= 70 && best.verified)) break;
  }

  if (!best || (!target.skipLocation && !best.verified)) {
    console.log(`MISS ${kind} ${target.slug} (best=${best?.score ?? "-"} ${best?.reason || "none"})`);
    return null;
  }

  const url = best.info.thumburl || best.info.url;
  const buf = await downloadBuffer(url.split("?")[0]);
  await toWebp(buf, destAbs);
  const stat = fs.statSync(destAbs);
  console.log(`OK   ${kind} ${target.slug}  ${Math.round(stat.size / 1024)}KB  ${best.title}  [${best.licenseShort}]`);
  return recordFromCandidate(target, kind, publicPath, best, url);
}

function tsEscape(value) {
  return JSON.stringify(value ?? "");
}

function writeCatalog(records) {
  const jsonPath = path.join(ROOT, "src", "data", "image-sources.json");
  fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
  fs.writeFileSync(jsonPath, JSON.stringify(records, null, 2));

  const body = records
    .map((item) => {
      return `  {
    slug: ${tsEscape(item.slug)},
    kind: ${tsEscape(item.kind)},
    name: ${tsEscape(item.name)},
    ${item.provinceSlug ? `provinceSlug: ${tsEscape(item.provinceSlug)},` : ""}
    file: ${tsEscape(item.file)},
    originalSource: ${tsEscape(item.originalSource)},
    provider: ${tsEscape(item.provider)},
    photographer: ${tsEscape(item.photographer)},
    license: ${tsEscape(item.license)},
    attributionRequired: ${item.attributionRequired ? "true" : "false"},
    verifiedLocation: ${item.verifiedLocation ? "true" : "false"},
    notes: ${tsEscape(item.notes || "")},
  }`;
    })
    .join(",\n");

  const file = `/* Generated by scripts/fetch-location-images.mjs — do not show on the public hero. */
export type ImageProvider = "unsplash" | "pexels" | "wikimedia";
export type ImageKind = "city" | "district" | "region" | "shared";

export type LocationImageRecord = {
  slug: string;
  kind: ImageKind;
  name: string;
  provinceSlug?: string;
  file: string;
  originalSource: string;
  provider: ImageProvider;
  photographer: string;
  license: string;
  attributionRequired: boolean;
  verifiedLocation: boolean;
  notes?: string;
};

export const locationImages: LocationImageRecord[] = [
${body}
];

export const locationImagesBySlug = new Map(
  locationImages.filter((item) => item.kind === "city" || item.kind === "district").map((item) => [item.slug, item]),
);

export const regionImagesBySlug = new Map(
  locationImages.filter((item) => item.kind === "region").map((item) => [item.slug, item]),
);

export const sharedImagesBySlug = new Map(
  locationImages.filter((item) => item.kind === "shared").map((item) => [item.slug, item]),
);
`;

  const out = path.join(ROOT, "src", "data", "image-sources.ts");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, file, "utf8");
}

if (process.argv.includes("--catalog-only")) {
  const progressPath = path.join(ROOT, "scripts", "image-progress.json");
  const records = JSON.parse(fs.readFileSync(progressPath, "utf8").replace(/^\uFEFF/, ""));
  writeCatalog(records);
  console.log("catalog written", records.length);
  process.exit(0);
}

async function convertExistingIfNeeded(srcJpg, destWebp) {
  const absJpg = path.join(PUBLIC, srcJpg.replace(/^\//, "").replaceAll("/", path.sep));
  const absWebp = path.join(PUBLIC, destWebp.replace(/^\//, "").replaceAll("/", path.sep));
  if (!fs.existsSync(absJpg)) return false;
  fs.mkdirSync(path.dirname(absWebp), { recursive: true });
  await sharp(absJpg)
    .rotate()
    .resize({ width: 1920, height: 1080, fit: "cover", position: "centre", withoutEnlargement: true })
    .webp({ quality: 80, effort: 4 })
    .toFile(absWebp);
  return true;
}

async function main() {
  const progressPath = path.join(ROOT, "scripts", "image-progress.json");
  const records = fs.existsSync(progressPath)
    ? JSON.parse(fs.readFileSync(progressPath, "utf8").replace(/^\uFEFF/, ""))
    : [];

  const has = (kind, slug) => records.some((item) => item.kind === kind && item.slug === slug);
  const push = (rec) => {
    if (!rec) return;
    const idx = records.findIndex((item) => item.kind === rec.kind && item.slug === rec.slug);
    if (idx >= 0) records[idx] = rec;
    else records.push(rec);
    fs.writeFileSync(progressPath, JSON.stringify(records, null, 2));
    writeCatalog(records);
  };

  for (const city of CITIES) {
    if (has("city", city.slug) && fs.existsSync(path.join(PUBLIC, "images", "cities", `${city.slug}.webp`))) {
      console.log(`SKIP city ${city.slug}`);
      continue;
    }
    push(await pickAndSave(city, "city", `/images/cities/${city.slug}.webp`));
  }

  for (const district of DISTRICTS) {
    if (has("district", district.slug) && fs.existsSync(path.join(PUBLIC, "images", "districts", `${district.slug}.webp`))) {
      console.log(`SKIP district ${district.slug}`);
      continue;
    }
    push(await pickAndSave(district, "district", `/images/districts/${district.slug}.webp`));
  }

  for (const region of REGIONS) {
    const jpg = `/images/regions/${region.fileSlug}.jpg`;
    const webp = `/images/regions/${region.fileSlug}.webp`;
    const converted = await convertExistingIfNeeded(jpg, webp);
    if (converted) {
      push({
        slug: region.fileSlug,
        kind: "region",
        name: region.name,
        file: webp,
        originalSource: "legacy regional stock (Unsplash/Pexels)",
        provider: "unsplash",
        photographer: "Unknown",
        license: "Unsplash License / Pexels License",
        attributionRequired: false,
        verifiedLocation: false,
        notes: "Bölgesel fallback; belirli bir il olarak işaretlenmez.",
      });
      console.log(`CONVERT region ${region.fileSlug}`);
      continue;
    }
    if (has("region", region.fileSlug) && fs.existsSync(path.join(PUBLIC, "images", "regions", `${region.fileSlug}.webp`))) {
      console.log(`SKIP region ${region.fileSlug}`);
      continue;
    }
    const rec = await pickAndSave(
      { ...region, skipLocation: true, lat: undefined, lon: undefined, r: 99, slug: region.fileSlug },
      "region",
      webp,
    );
    if (rec) {
      rec.slug = region.fileSlug;
      rec.verifiedLocation = false;
      rec.notes = `${region.name} bölgesel fallback. ${rec.notes || ""}`;
      push(rec);
    }
  }

  for (const shared of SHARED) {
    const jpg = shared.file.replace(".webp", ".jpg");
    const converted = await convertExistingIfNeeded(jpg, shared.file);
    if (converted) {
      push({
        slug: shared.slug,
        kind: "shared",
        name: shared.name,
        file: shared.file,
        originalSource: "legacy stock (Unsplash/Pexels)",
        provider: "unsplash",
        photographer: "Unknown",
        license: "Unsplash License / Pexels License",
        attributionRequired: false,
        verifiedLocation: false,
        notes: "Lojistik stok görsel; Unsplash/Pexels lisansı. Fotoğrafçı kaydı mevcut dosyada yok.",
      });
      console.log(`CONVERT shared ${shared.slug}`);
      continue;
    }
    const destAbs = path.join(PUBLIC, shared.file.replace(/^\//, "").replaceAll("/", path.sep));
    if (has("shared", shared.slug) && fs.existsSync(destAbs)) {
      console.log(`SKIP shared ${shared.slug}`);
      continue;
    }
    const rec = await pickAndSave(
      {
        slug: shared.slug,
        name: shared.name,
        tokens: shared.queries[0].split(" ").slice(0, 2),
        queries: shared.queries,
        skipLocation: true,
        r: 99,
      },
      "shared",
      shared.file,
    );
    if (rec) {
      rec.verifiedLocation = false;
      rec.notes = rec.notes || "Lojistik / operasyon görseli";
      push(rec);
    }
  }

  writeCatalog(records);
  const missCities = CITIES.filter((item) => !records.some((rec) => rec.kind === "city" && rec.slug === item.slug));
  const missDistricts = DISTRICTS.filter((item) => !records.some((rec) => rec.kind === "district" && rec.slug === item.slug));
  console.log("\n--- SUMMARY ---");
  console.log("cities ok", records.filter((item) => item.kind === "city").length, "/", CITIES.length);
  console.log("districts ok", records.filter((item) => item.kind === "district").length, "/", DISTRICTS.length);
  console.log("missing cities", missCities.map((item) => item.slug).join(", ") || "none");
  console.log("missing districts", missDistricts.map((item) => item.slug).join(", ") || "none");
  fs.writeFileSync(path.join(ROOT, "scripts", "image-fetch-log.json"), JSON.stringify({ missCities, missDistricts, count: records.length }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
