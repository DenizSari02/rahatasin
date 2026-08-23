import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type GscRow = {
  route: string;
  query: string;
  impressions: number;
  clicks: number;
  ctr: number;
  position: number;
};

export type OpportunityClass =
  | "WINNER"
  | "HIGH_IMPRESSIONS_LOW_CTR"
  | "STRIKING_DISTANCE"
  | "NEAR_PAGE_ONE"
  | "LOW_SIGNAL";

export type ClassifiedQuery = GscRow & {
  classification: OpportunityClass;
};

const DATA_JSON = ["data/search-console.json", "data/gsc.json"];
const DATA_CSV = ["data/search-console.csv", "data/gsc.csv"];

function toNumber(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const normalized = value.replace("%", "").replace(",", ".").trim();
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function normalizeRow(raw: Record<string, unknown>): GscRow | null {
  const route = String(raw.route ?? raw.page ?? raw.slug ?? "").replace(/^\//, "").trim();
  const query = String(raw.query ?? raw.keys ?? "").trim();
  if (!route || !query) return null;
  const impressions = toNumber(raw.impressions);
  const clicks = toNumber(raw.clicks);
  let ctr = toNumber(raw.ctr);
  if (ctr > 1) ctr = ctr / 100;
  if (!ctr && impressions > 0) ctr = clicks / impressions;
  return {
    route: route.replace(/\.html$/, ""),
    query,
    impressions,
    clicks,
    ctr,
    position: toNumber(raw.position),
  };
}

function parseCsv(text: string): GscRow[] {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((item) => item.trim().toLowerCase());
  const rows: GscRow[] = [];
  for (const line of lines.slice(1)) {
    const cols = line.split(",").map((item) => item.trim());
    const raw: Record<string, unknown> = {};
    headers.forEach((header, index) => {
      raw[header] = cols[index];
    });
    const row = normalizeRow(raw);
    if (row) rows.push(row);
  }
  return rows;
}

export function loadSearchConsoleData(root = process.cwd()): GscRow[] {
  for (const relative of DATA_JSON) {
    const file = join(root, relative);
    if (!existsSync(file)) continue;
    const parsed = JSON.parse(readFileSync(file, "utf8")) as unknown;
    const list = Array.isArray(parsed) ? parsed : Array.isArray((parsed as { rows?: unknown }).rows)
      ? ((parsed as { rows: unknown[] }).rows)
      : [];
    return list
      .map((item) => (item && typeof item === "object" ? normalizeRow(item as Record<string, unknown>) : null))
      .filter((item): item is GscRow => item !== null);
  }

  for (const relative of DATA_CSV) {
    const file = join(root, relative);
    if (!existsSync(file)) continue;
    return parseCsv(readFileSync(file, "utf8"));
  }

  return [];
}

export function classifyGscRow(row: GscRow): OpportunityClass {
  if (row.impressions < 20) return "LOW_SIGNAL";
  if (row.position > 0 && row.position <= 5 && row.impressions >= 20) return "WINNER";
  if (row.impressions >= 200 && row.ctr < 0.03 && row.position <= 20) return "HIGH_IMPRESSIONS_LOW_CTR";
  if (row.position >= 4 && row.position <= 15 && row.impressions >= 50) return "STRIKING_DISTANCE";
  if (row.position >= 8 && row.position <= 20 && row.impressions >= 30) return "NEAR_PAGE_ONE";
  return "LOW_SIGNAL";
}

export function classifySearchConsole(rows: GscRow[]): ClassifiedQuery[] {
  return rows.map((row) => ({ ...row, classification: classifyGscRow(row) }));
}

let impressionCache: Map<string, number> | null = null;

export function gscImpressionsForRoute(slug: string): number {
  if (!impressionCache) {
    impressionCache = new Map();
    for (const row of loadSearchConsoleData()) {
      const key = row.route.replace(/^\//, "");
      impressionCache.set(key, (impressionCache.get(key) ?? 0) + row.impressions);
    }
  }
  return impressionCache.get(slug) ?? 0;
}

export function suggestedTitle(currentTitle: string, h1: string): string {
  if (currentTitle.includes("Parsiyel") || currentTitle.includes("Yük Taşıma")) return currentTitle;
  if (h1.length <= 36) return `${h1} | Parsiyel & Komple Taşıma`;
  return `${h1} | RahaTaşın`;
}

export function suggestedDescription(h1: string, from: string, to: string): string {
  return `${from} çıkışlı ${to} evden eve nakliyat ve parça eşya taşıma. Rotanıza uygun kamyon ve kamyonet seçenekleri için size özel fiyat alın.`;
}
