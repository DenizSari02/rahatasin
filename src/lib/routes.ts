import { routeDistanceKm } from "@/lib/distance";
import { isLegacyIzmirPair, type Location } from "@/lib/locations";
import { getRouteHeroMedia } from "@/lib/media";
import { OPPORTUNITY_INDEX_THRESHOLD, routeOpportunityScore } from "@/lib/opportunity";
import { scoreRoutePair } from "@/lib/quality";
import {
  findRouteConfig,
  getEnabledRouteConfigs,
  requireLocation,
  type RouteConfig,
} from "@/lib/route-catalog";
import { buildRouteSlug, parseRouteSlug } from "@/lib/route-slug";
import { applyLaunchIndexPolicy, type LaunchTier } from "@/lib/launch-tier";
import { isPriorityRoute, priorityRank, priorityRoutes } from "@/lib/seo-priority";
import { aTo, den, variantIndex } from "@/lib/utils";

export type RouteRecord = {
  slug: string;
  from: Location;
  to: Location;
  /** TIER 1 launch index only. Users can still open TIER 2/3 URLs. */
  indexable: boolean;
  qualityEligible: boolean;
  launchTier: LaunchTier;
  launchScore: number;
  qualityScore: number;
  opportunityScore: number;
  priority: number;
  commercialScore: number;
};

export type RouteIndexOverride = {
  from: string;
  to: string;
  indexable: boolean;
};

/**
 * New programmatic routes default to noindex until quality + opportunity gates pass.
 * Legacy İzmir pairs keep the original quality-gate indexability.
 */
export const routeIndexOverrides: RouteIndexOverride[] = [];

export { buildRouteSlug, parseRouteSlug };

const overrideKey = (from: string, to: string) => `${from}__${to}`;

const overrideMap = new Map(
  routeIndexOverrides.map((item) => [overrideKey(item.from, item.to), item.indexable]),
);

export const POPULAR_PAIRS: Array<[string, string]> = [
  ["izmir", "istanbul"],
  ["istanbul", "izmir"],
  ["izmir", "bodrum"],
  ["bodrum", "izmir"],
  ["izmir", "ankara"],
  ["ankara", "izmir"],
  ["van", "izmir"],
  ["izmir", "antalya"],
  ["izmir", "bursa"],
  ["izmir", "gaziantep"],
  ["izmir", "mugla"],
  ["izmir", "denizli"],
  ["izmir", "konya"],
  ["izmir", "adana"],
  ["istanbul", "ankara"],
  ["ankara", "istanbul"],
  ["istanbul", "bursa"],
  ["bursa", "istanbul"],
];

const popularSet = new Set(POPULAR_PAIRS.map(([from, to]) => overrideKey(from, to)));

function isPopularPair(from: Location, to: Location): boolean {
  return popularSet.has(overrideKey(from.slug, to.slug));
}

function isQualityEligible(
  from: Location,
  to: Location,
  qualityIndexable: boolean,
  opportunity: number,
  config?: RouteConfig,
): boolean {
  const override = overrideMap.get(overrideKey(from.slug, to.slug));
  if (typeof override === "boolean") return override;
  if (typeof config?.indexable === "boolean") return config.indexable;
  if (isLegacyIzmirPair(from, to)) return qualityIndexable;

  if (from.type === "district" && to.type === "district") return false;
  if (!qualityIndexable) return false;
  if (opportunity < OPPORTUNITY_INDEX_THRESHOLD) return false;
  if ((from.type === "district" || to.type === "district") && opportunity < 86) return false;
  const hero = getRouteHeroMedia(from, to);
  if (hero.source === "fallback") return false;
  return true;
}

export function createRoute(origin: Location | string, destination: Location | string): RouteRecord {
  const from = typeof origin === "string" ? requireLocation(origin) : origin;
  const to = typeof destination === "string" ? requireLocation(destination) : destination;
  if (from.slug === to.slug) {
    throw new Error("Origin ve destination aynı lokasyon olamaz.");
  }
  const config = findRouteConfig(from.slug, to.slug);
  const quality = scoreRoutePair(from, to, { isPopular: isPopularPair(from, to) });
  const opportunity = routeOpportunityScore(from, to, {
    qualityScore: quality.score,
    priority: config?.priority,
  });
  const qualityEligible = isQualityEligible(from, to, quality.indexable, opportunity, config);
  return {
    slug: buildRouteSlug(from.slug, to.slug),
    from,
    to,
    qualityScore: quality.score,
    opportunityScore: opportunity,
    priority: config?.priority ?? 40,
    commercialScore: config?.commercialScore ?? 0,
    qualityEligible,
    launchTier: qualityEligible ? 2 : 3,
    launchScore: 0,
    indexable: qualityEligible,
  };
}

export function isRouteIndexable(from: Location, to: Location): boolean {
  return createRoute(from, to).indexable;
}

export function isEnabledCatalogPair(fromSlug: string, toSlug: string): boolean {
  const config = findRouteConfig(fromSlug, toSlug);
  return Boolean(config?.enabled);
}

let routesCache: RouteRecord[] | null = null;
let routesBySlug: Map<string, RouteRecord> | null = null;

function ensureCache() {
  if (routesCache && routesBySlug) return;
  routesCache = getEnabledRouteConfigs().map((config) => createRoute(config.origin, config.destination));
  applyLaunchIndexPolicy(routesCache);
  routesBySlug = new Map(routesCache.map((route) => [route.slug, route]));
}

export function getRouteBySlug(slug: string): RouteRecord | null {
  const parsed = parseRouteSlug(slug);
  if (!parsed) return null;
  ensureCache();
  return routesBySlug?.get(slug) ?? null;
}

export function getAllRoutes(): RouteRecord[] {
  ensureCache();
  return routesCache ?? [];
}

export function getIndexableRoutes(): RouteRecord[] {
  return getAllRoutes().filter((route) => route.indexable);
}

export function getNoindexRoutes(): RouteRecord[] {
  return getAllRoutes().filter((route) => !route.indexable);
}

export function getPopularRoutes(): RouteRecord[] {
  return POPULAR_PAIRS.map(([from, to]) => getRouteBySlug(buildRouteSlug(from, to))).filter(
    (route): route is RouteRecord => route !== null,
  );
}

export function getPopularOutbound(): RouteRecord[] {
  return getPopularRoutes().filter((route) => route.from.slug === "izmir");
}

export function getPopularInbound(): RouteRecord[] {
  return getPopularRoutes().filter((route) => route.to.slug === "izmir");
}

export type LinkedRoute = RouteRecord & { anchor: string };

export type RelatedLinkGroup = {
  title: string;
  routes: LinkedRoute[];
};

function uniquePush(target: RouteRecord[], seen: Set<string>, items: RouteRecord[], limit: number) {
  for (const item of items) {
    if (target.length >= limit) break;
    if (seen.has(item.slug)) continue;
    seen.add(item.slug);
    target.push(item);
  }
}

export function relatedAnchor(seed: string, target: RouteRecord): string {
  const variants = [
    `${target.from.name} ${target.to.name} evden eve nakliyat`,
    `${den(target.from.name)} ${aTo(target.to.name)} evden eve`,
    `${target.to.name} yönü eşya taşıma`,
    `${target.from.name} → ${target.to.name}`,
  ];
  return variants[variantIndex(`${seed}:${target.slug}`, variants.length)];
}

function withAnchors(current: RouteRecord, routes: RouteRecord[]): LinkedRoute[] {
  return routes.map((route) => ({ ...route, anchor: relatedAnchor(current.slug, route) }));
}

export function getRelatedLinkGroups(current: RouteRecord, limit = 8): RelatedLinkGroup[] {
  const cap = Math.min(8, Math.max(5, limit));
  const all = getAllRoutes();
  const preferIndexable = (items: RouteRecord[]) =>
    [...items].sort(
      (a, b) =>
        Number(b.indexable) - Number(a.indexable) ||
        b.opportunityScore - a.opportunityScore ||
        b.qualityScore - a.qualityScore,
    );
  const seen = new Set<string>([current.slug]);
  const km = routeDistanceKm(current.from, current.to);

  const reverse = getRouteBySlug(buildRouteSlug(current.to.slug, current.from.slug));

  const nearby = all
    .filter((route) => {
      if (route.slug === current.slug) return false;
      if (route.from.slug !== current.from.slug) return false;
      if (route.to.slug === current.to.slug) return false;
      const sameRegion = route.to.region === current.to.region;
      const similarDistance = Math.abs(routeDistanceKm(route.from, route.to) - km) <= 280;
      return sameRegion || similarDistance;
    })
    .sort((a, b) => {
      const regionBoostA = a.to.region === current.to.region ? 0 : 1;
      const regionBoostB = b.to.region === current.to.region ? 0 : 1;
      if (regionBoostA !== regionBoostB) return regionBoostA - regionBoostB;
      return (
        Math.abs(routeDistanceKm(a.from, a.to) - km) - Math.abs(routeDistanceKm(b.from, b.to) - km)
      );
    });

  const originRoutes = all.filter(
    (route) => route.slug !== current.slug && route.from.slug === current.from.slug,
  );
  const destRoutes = all.filter(
    (route) => route.slug !== current.slug && (route.to.slug === current.to.slug || route.from.slug === current.to.slug),
  );

  const priorityRelated = all
    .filter((route) => {
      if (!isPriorityRoute(route.slug) || route.slug === current.slug) return false;
      return (
        route.from.slug === current.from.slug ||
        route.to.slug === current.to.slug ||
        route.to.region === current.to.region
      );
    })
    .sort((a, b) => priorityRank(a.slug) - priorityRank(b.slug));

  const gather = Math.max(cap * 3, 16);
  const picked: RouteRecord[] = [];
  if (reverse) uniquePush(picked, seen, [reverse], gather);
  uniquePush(picked, seen, preferIndexable(originRoutes), gather);
  uniquePush(picked, seen, preferIndexable(destRoutes), gather);
  uniquePush(picked, seen, priorityRelated, gather);
  uniquePush(picked, seen, preferIndexable(nearby), gather);
  uniquePush(picked, seen, getPopularOutbound().filter((item) => item.indexable), gather);
  uniquePush(picked, seen, getPopularInbound().filter((item) => item.indexable), gather);
  picked.sort(
    (a, b) =>
      Number(b.indexable) - Number(a.indexable) ||
      b.opportunityScore - a.opportunityScore ||
      b.qualityScore - a.qualityScore,
  );
  if (picked.length > cap) picked.length = cap;

  const groups: RelatedLinkGroup[] = [];
  const reverseSet = new Set(reverse ? [reverse.slug] : []);
  const originSet = new Set(originRoutes.map((item) => item.slug));
  const destSet = new Set(destRoutes.map((item) => item.slug));
  const nearbySet = new Set(nearby.map((item) => item.slug));
  const prioritySet = new Set(priorityRelated.map((item) => item.slug));
  const outSet = new Set(getPopularOutbound().map((item) => item.slug));
  const inSet = new Set(getPopularInbound().map((item) => item.slug));

  const groupDefs: Array<{ title: string; match: (slug: string) => boolean }> = [
    { title: "İlgili şehir rotaları", match: (slug) => reverseSet.has(slug) || originSet.has(slug) || destSet.has(slug) },
    { title: "Öne çıkan hatlar", match: (slug) => prioritySet.has(slug) },
    { title: "Yakın destinasyonlar", match: (slug) => nearbySet.has(slug) },
    { title: "Popüler çıkış rotaları", match: (slug) => outSet.has(slug) },
    { title: "Popüler varış rotaları", match: (slug) => inSet.has(slug) },
  ];

  const assigned = new Set<string>();
  for (const def of groupDefs) {
    const routes = picked.filter((item) => def.match(item.slug) && !assigned.has(item.slug));
    for (const route of routes) assigned.add(route.slug);
    if (routes.length > 0) {
      groups.push({ title: def.title, routes: withAnchors(current, routes) });
    }
  }

  return groups;
}

export function getLaunchShowcaseRoutes(limit = 16): RouteRecord[] {
  const seen = new Set<string>();
  const picked: RouteRecord[] = [];
  for (const slug of priorityRoutes) {
    const route = getRouteBySlug(slug);
    if (!route?.indexable || seen.has(route.slug)) continue;
    seen.add(route.slug);
    picked.push(route);
  }
  const rest = getIndexableRoutes()
    .filter((route) => !seen.has(route.slug))
    .sort((a, b) => b.launchScore - a.launchScore || b.opportunityScore - a.opportunityScore);
  for (const route of rest) {
    if (picked.length >= limit) break;
    seen.add(route.slug);
    picked.push(route);
  }
  return picked.slice(0, limit);
}

export function getRelatedRoutes(current: RouteRecord, limit = 8): RouteRecord[] {
  return getRelatedLinkGroups(current, limit).flatMap((group) => group.routes).slice(0, limit);
}

export function getRoutesFromLocation(slug: string): RouteRecord[] {
  return getAllRoutes()
    .filter((route) => route.from.slug === slug || route.to.slug === slug)
    .sort(
      (a, b) =>
        Number(b.indexable) - Number(a.indexable) ||
        b.opportunityScore - a.opportunityScore ||
        b.qualityScore - a.qualityScore,
    );
}
