import type { Location } from "@/lib/locations";

const METRO_SLUGS = new Set([
  "istanbul",
  "ankara",
  "izmir",
  "bursa",
  "antalya",
  "adana",
  "konya",
  "gaziantep",
  "kocaeli",
  "mersin",
]);

const POPULATION: Record<string, number> = {
  istanbul: 10,
  ankara: 9,
  izmir: 9,
  bursa: 8,
  antalya: 8,
  adana: 7,
  konya: 7,
  gaziantep: 7,
  kocaeli: 8,
  mersin: 7,
  kayseri: 6,
  diyarbakir: 6,
  samsun: 6,
  tekirdag: 6,
  denizli: 6,
  mugla: 6,
  manisa: 6,
  aydin: 5,
  balikesir: 6,
  eskisehir: 6,
  hatay: 6,
  sanliurfa: 5,
  sakarya: 6,
  trabzon: 5,
  malatya: 5,
  van: 5,
};

const COMMERCIAL: Record<string, number> = {
  istanbul: 10,
  ankara: 9,
  izmir: 9,
  bursa: 8,
  kocaeli: 9,
  gaziantep: 8,
  adana: 8,
  mersin: 8,
  antalya: 8,
  konya: 7,
  denizli: 7,
  manisa: 7,
  tekirdag: 7,
  sakarya: 7,
  gebze: 9,
  tuzla: 8,
  kemalpasa: 8,
  bornova: 7,
  bodrum: 7,
  alanya: 6,
};

const LOGISTICS: Record<string, number> = {
  istanbul: 10,
  kocaeli: 10,
  izmir: 9,
  mersin: 9,
  tekirdag: 8,
  gaziantep: 8,
  bursa: 8,
  ankara: 8,
  gebze: 10,
  tuzla: 9,
  kemalpasa: 9,
  bornova: 8,
  sakarya: 7,
  adana: 7,
};

function clampTier(value: number): number {
  return Math.max(1, Math.min(10, Math.round(value)));
}

export function populationTier(location: Location): number {
  if (typeof location.populationTier === "number") return clampTier(location.populationTier);
  if (POPULATION[location.slug]) return POPULATION[location.slug];
  if (location.parentSlug && POPULATION[location.parentSlug]) {
    return clampTier(POPULATION[location.parentSlug] - 2);
  }
  if (METRO_SLUGS.has(location.slug)) return 6;
  return location.type === "district" ? 4 : 3;
}

export function commercialTier(location: Location): number {
  if (typeof location.commercialTier === "number") return clampTier(location.commercialTier);
  if (COMMERCIAL[location.slug]) return COMMERCIAL[location.slug];
  if (location.economy.includes("sanayi") && location.economy.includes("liman")) return 8;
  if (location.economy.includes("sanayi") || location.economy.includes("ticaret")) return 6;
  if (location.economy.includes("turizm")) return 5;
  return 4;
}

export function logisticsTier(location: Location): number {
  if (typeof location.logisticsTier === "number") return clampTier(location.logisticsTier);
  if (LOGISTICS[location.slug]) return LOGISTICS[location.slug];
  if (location.economy.includes("liman")) return 8;
  if (location.economy.includes("sanayi")) return 7;
  return 4;
}

export function isMetroLocation(location: Location): boolean {
  return METRO_SLUGS.has(location.slug) || METRO_SLUGS.has(location.parentSlug ?? "");
}
