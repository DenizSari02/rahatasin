import {
  getHub,
  getLocation,
  getRouteEndpoints,
  isLegacyIzmirPair,
  provinceSlugOf,
  type Location,
} from "@/lib/locations";
import { commercialTier } from "@/lib/location-tiers";

export type RouteConfig = {
  origin: string;
  destination: string;
  enabled: boolean;
  /** Explicit override. Omit for automatic quality/opportunity gate. */
  indexable?: boolean;
  priority: number;
  commercialScore: number;
  qualityScore?: number;
};

export const COMMERCIAL_CORE_SLUGS = [
  "istanbul",
  "ankara",
  "izmir",
  "bursa",
  "antalya",
  "kocaeli",
  "konya",
  "adana",
  "gaziantep",
  "mersin",
  "kayseri",
  "samsun",
  "denizli",
  "manisa",
  "balikesir",
  "mugla",
  "tekirdag",
  "sakarya",
  "eskisehir",
  "diyarbakir",
] as const;

export const COMMERCIAL_CORE = new Set<string>(COMMERCIAL_CORE_SLUGS);

export const HIGH_VALUE_DISTRICTS = [
  "bodrum",
  "alanya",
  "gebze",
  "tuzla",
  "bornova",
  "kemalpasa",
  "cesme",
  "kusadasi",
] as const;

const DISTRICT_CITY_TARGETS = [
  "istanbul",
  "ankara",
  "bursa",
  "antalya",
  "izmir",
  "kocaeli",
  "gaziantep",
  "mersin",
] as const;

const DISTRICT_DISTRICT_PAIRS: Array<[string, string]> = [
  ["bornova", "tuzla"],
  ["kemalpasa", "gebze"],
  ["tuzla", "gebze"],
  ["bornova", "gebze"],
];

const PRIORITY_PAIRS = new Set([
  "istanbul__ankara",
  "ankara__istanbul",
  "istanbul__izmir",
  "izmir__istanbul",
  "istanbul__bursa",
  "bursa__istanbul",
  "istanbul__antalya",
  "antalya__istanbul",
  "izmir__bodrum",
  "bodrum__izmir",
  "izmir__fethiye",
  "istanbul__bodrum",
  "izmir__ankara",
  "ankara__izmir",
  "bursa__antalya",
  "gaziantep__istanbul",
  "istanbul__gaziantep",
]);

function pairKey(origin: string, destination: string): string {
  return `${origin}__${destination}`;
}

function commercialScoreFor(origin: Location, destination: Location): number {
  return Math.round(((commercialTier(origin) + commercialTier(destination)) / 20) * 100);
}

function priorityFor(origin: string, destination: string, originLoc: Location, destLoc: Location): number {
  if (PRIORITY_PAIRS.has(pairKey(origin, destination))) return 95;
  if (COMMERCIAL_CORE.has(origin) && COMMERCIAL_CORE.has(destination)) return 70;
  if (originLoc.type === "district" && destLoc.type === "district") return 20;
  if (originLoc.type === "district" || destLoc.type === "district") return 55;
  return 40;
}

function addPair(
  map: Map<string, RouteConfig>,
  origin: Location,
  destination: Location,
  extra?: Partial<RouteConfig>,
) {
  if (origin.slug === destination.slug) return;
  if (!origin.routeEndpoint || !destination.routeEndpoint) return;
  const key = pairKey(origin.slug, destination.slug);
  if (map.has(key)) return;
  map.set(key, {
    origin: origin.slug,
    destination: destination.slug,
    enabled: true,
    priority: priorityFor(origin.slug, destination.slug, origin, destination),
    commercialScore: commercialScoreFor(origin, destination),
    ...extra,
  });
}

export function theoreticalCombinationCount(): number {
  const n = getRouteEndpoints().length;
  return n * Math.max(0, n - 1);
}

let configsCache: RouteConfig[] | null = null;
let configByPair: Map<string, RouteConfig> | null = null;

export function getRouteConfigs(): RouteConfig[] {
  if (configsCache) return configsCache;
  const map = new Map<string, RouteConfig>();
  const hub = getHub();
  const endpoints = getRouteEndpoints();
  const bySlug = new Map(endpoints.map((item) => [item.slug, item]));

  for (const other of endpoints) {
    if (other.slug === hub.slug) continue;
    if (!isLegacyIzmirPair(hub, other)) continue;
    addPair(map, hub, other);
    addPair(map, other, hub);
  }

  const core = COMMERCIAL_CORE_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (item): item is Location => Boolean(item),
  );
  for (const origin of core) {
    for (const destination of core) {
      addPair(map, origin, destination);
    }
  }

  for (const districtSlug of HIGH_VALUE_DISTRICTS) {
    const district = bySlug.get(districtSlug);
    if (!district) continue;
    for (const citySlug of DISTRICT_CITY_TARGETS) {
      const city = bySlug.get(citySlug);
      if (!city) continue;
      if (provinceSlugOf(district) === city.slug) continue;
      addPair(map, district, city);
      addPair(map, city, district);
    }
  }

  for (const [a, b] of DISTRICT_DISTRICT_PAIRS) {
    const origin = bySlug.get(a);
    const destination = bySlug.get(b);
    if (!origin || !destination) continue;
    addPair(map, origin, destination, { indexable: false });
    addPair(map, destination, origin, { indexable: false });
  }

  configsCache = [...map.values()];
  configByPair = map;
  return configsCache;
}

export function getEnabledRouteConfigs(): RouteConfig[] {
  return getRouteConfigs().filter((item) => item.enabled);
}

export function findRouteConfig(origin: string, destination: string): RouteConfig | undefined {
  getRouteConfigs();
  return configByPair?.get(pairKey(origin, destination));
}

export function requireLocation(slug: string): Location {
  const location = getLocation(slug);
  if (!location) throw new Error(`Lokasyon bulunamadı: ${slug}`);
  return location;
}
