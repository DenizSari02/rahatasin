import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CITIES, DISTRICTS } from "./location-image-targets.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.join(ROOT, "public");

function loadCatalog() {
  const progress = path.join(ROOT, "scripts", "image-progress.json");
  if (fs.existsSync(progress)) return JSON.parse(fs.readFileSync(progress, "utf8").replace(/^\uFEFF/, ""));
  const json = path.join(ROOT, "src", "data", "image-sources.json");
  if (fs.existsSync(json)) return JSON.parse(fs.readFileSync(json, "utf8").replace(/^\uFEFF/, ""));
  throw new Error("image catalog not found");
}

function absFromPublic(file) {
  return path.join(PUBLIC, file.replace(/^\//, "").replaceAll("/", path.sep));
}

async function main() {
  const catalog = loadCatalog();
  const cities = catalog.filter((item) => item.kind === "city");
  const districts = catalog.filter((item) => item.kind === "district");
  const bySlug = new Map(catalog.map((item) => [`${item.kind}:${item.slug}`, item]));

  const missingCityFiles = [];
  const cityFallback = [];
  const verifiedCities = [];
  for (const city of CITIES) {
    const rec = bySlug.get(`city:${city.slug}`);
    if (!rec?.verifiedLocation) {
      cityFallback.push(city.slug);
      continue;
    }
    if (!fs.existsSync(absFromPublic(rec.file))) missingCityFiles.push(city.slug);
    else verifiedCities.push(city.slug);
  }

  const missingDistrictFiles = [];
  const districtFallback = [];
  const uniqueDistricts = [];
  for (const district of DISTRICTS) {
    const rec = bySlug.get(`district:${district.slug}`);
    if (!rec?.verifiedLocation) {
      districtFallback.push(district.slug);
      continue;
    }
    if (!fs.existsSync(absFromPublic(rec.file))) missingDistrictFiles.push(district.slug);
    else uniqueDistricts.push(district.slug);
  }

  const usage = new Map();
  for (const rec of [...cities, ...districts]) {
    if (!rec.verifiedLocation) continue;
    const list = usage.get(rec.file) || [];
    list.push(`${rec.kind}:${rec.slug}`);
    usage.set(rec.file, list);
  }
  const sharedFiles = [...usage.entries()].filter(([, slugs]) => slugs.length > 1);

  const files = [];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(webp|jpg|jpeg|png)$/i.test(entry.name)) {
        const stat = fs.statSync(full);
        files.push({ file: path.relative(PUBLIC, full).replaceAll("\\", "/"), bytes: stat.size });
      }
    }
  }
  walk(path.join(PUBLIC, "images"));
  files.sort((a, b) => b.bytes - a.bytes);
  const totalBytes = files.reduce((sum, item) => sum + item.bytes, 0);

  const report = {
    citiesVerified: verifiedCities.length,
    citiesTotal: CITIES.length,
    citiesFallback: cityFallback,
    districtsUnique: uniqueDistricts.length,
    districtsTotal: DISTRICTS.length,
    districtsFallback: districtFallback,
    missingFiles: { cities: missingCityFiles, districts: missingDistrictFiles },
    sameFileMultipleLocations: Object.fromEntries(sharedFiles),
    imageCount: files.length,
    totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
    largest10: files.slice(0, 10).map((item) => ({
      file: item.file,
      kb: Math.round(item.bytes / 1024),
    })),
  };

  console.log(JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(ROOT, "scripts", "image-verify-report.json"), JSON.stringify(report, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
