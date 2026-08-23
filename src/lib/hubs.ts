import { LEGACY_DISTRICT_ENDPOINTS, getCities, getLocation, type Location } from "@/lib/locations";
import { MAJOR_SLUGS, uniqueTokenCount } from "@/lib/quality";
import { districtsOfProvince } from "@/lib/places";
import { buildHubSlug, parseHubSlug } from "@/lib/route-slug";
import { getAllRoutes, getIndexableRoutes, getPopularRoutes, type RouteRecord } from "@/lib/routes";
import { hubPrioritySlugs, isPriorityRoute } from "@/lib/seo-priority";

export const HUB_QUALITY_THRESHOLD = 55;

export type CityHubRecord = {
  slug: string;
  location: Location;
  indexable: boolean;
  qualityScore: number;
  reasons: string[];
  relatedRoutes: RouteRecord[];
};

function isDistrictHubCandidate(location: Location): boolean {
  if (location.type !== "district") return false;
  if (!location.routeEndpoint || !location.indexable) return false;
  return (LEGACY_DISTRICT_ENDPOINTS as readonly string[]).includes(location.slug);
}

function relatedFor(location: Location, all: RouteRecord[]): RouteRecord[] {
  if (location.slug === "izmir") {
    const seen = new Set<string>();
    const picked: RouteRecord[] = [];
    for (const route of [...getPopularRoutes(), ...getIndexableRoutes()]) {
      if (seen.has(route.slug) || !route.indexable) continue;
      seen.add(route.slug);
      picked.push(route);
      if (picked.length >= 8) break;
    }
    return picked;
  }

  const province = location.type === "city" ? location.slug : (location.provinceSlug ?? location.parentSlug ?? location.slug);

  return all
    .filter((route) => {
      const fromP = route.from.type === "city" ? route.from.slug : (route.from.provinceSlug ?? route.from.parentSlug ?? route.from.slug);
      const toP = route.to.type === "city" ? route.to.slug : (route.to.provinceSlug ?? route.to.parentSlug ?? route.to.slug);
      return (
        route.from.slug === location.slug ||
        route.to.slug === location.slug ||
        fromP === province ||
        toP === province
      );
    })
    .sort((a, b) => {
      const pri = Number(isPriorityRoute(b.slug)) - Number(isPriorityRoute(a.slug));
      if (pri !== 0) return pri;
      const fromBoost = Number(b.from.slug === location.slug) - Number(a.from.slug === location.slug);
      if (fromBoost !== 0) return fromBoost;
      return Number(b.indexable) - Number(a.indexable) || b.opportunityScore - a.opportunityScore;
    })
    .slice(0, 8);
}

export function scoreCityHub(location: Location, related: RouteRecord[]): {
  score: number;
  indexable: boolean;
  reasons: string[];
} {
  const reasons: string[] = [];
  let score = 0;

  if (location.type === "district" && !isDistrictHubCandidate(location)) {
    return { score: 0, indexable: false, reasons: ["ilçe hub adayı değil"] };
  }

  score += 12;

  const descLen = location.description.trim().length + location.arrivalNotes.trim().length;
  if (descLen >= 140) score += 22;
  else if (descLen >= 90) score += 12;
  else reasons.push("şehir açıklaması kısa");

  const districtCount = Math.max(location.popularDistricts.length, districtsOfProvince(location.slug).length);
  if (districtCount >= 4) score += 16;
  else if (districtCount >= 3) score += 10;
  else reasons.push("ilçe listesi yetersiz");

  const tokens = uniqueTokenCount(
    [location.description, location.arrivalNotes, location.highway, location.popularDistricts.join(" ")].join(" "),
  );
  if (tokens >= 18) score += 16;
  else if (tokens >= 12) score += 8;
  else reasons.push("özgün hub içeriği zayıf");

  const indexableRelated = related.filter((item) => item.indexable);
  if (indexableRelated.length >= 1) score += 16;
  else if (related.length >= 1) score += 8;
  else reasons.push("bağlı rota sayısı sınırlı");

  if (location.slug === "izmir") score += 18;
  else if (MAJOR_SLUGS.has(location.slug)) score += 12;
  else if (location.type === "city") score += 14;
  else if (location.type === "district") score += 10;

  const indexable =
    location.type === "city"
      ? descLen >= 90 && districtCount >= 3 && tokens >= 12 && score >= HUB_QUALITY_THRESHOLD
      : score >= HUB_QUALITY_THRESHOLD &&
        related.length >= 2 &&
        descLen >= 160 &&
        location.popularDistricts.length >= 3 &&
        indexableRelated.length >= 1 &&
        tokens >= 16;

  if (!indexable) reasons.push(`hub eşiği karşılanmadı (${score}/${HUB_QUALITY_THRESHOLD})`);

  return { score, indexable, reasons };
}

function toHub(location: Location, all: RouteRecord[], requireIndexable: boolean): CityHubRecord | null {
  const related = relatedFor(location, all);
  const quality = scoreCityHub(location, related);
  if (requireIndexable && !quality.indexable) return null;
  if (location.type === "district" && !quality.indexable) return null;
  return {
    slug: buildHubSlug(location.slug),
    location,
    indexable: location.type === "district" ? false : quality.indexable,
    qualityScore: quality.score,
    reasons: quality.reasons,
    relatedRoutes: related,
  };
}

export function getAllCityHubs(): CityHubRecord[] {
  const all = getAllRoutes();
  const cities = getCities()
    .map((location) => toHub(location, all, false))
    .filter((item): item is CityHubRecord => item !== null);
  const districts = LEGACY_DISTRICT_ENDPOINTS.map((slug) => getLocation(slug))
    .filter((item): item is Location => Boolean(item))
    .map((location) => toHub(location, all, true))
    .filter((item): item is CityHubRecord => item !== null);
  return [...cities, ...districts];
}

export function getIndexableCityHubs(): CityHubRecord[] {
  return getAllCityHubs().filter((hub) => hub.indexable);
}

export function getCityHubBySlug(slug: string): CityHubRecord | null {
  const locationSlug = parseHubSlug(slug);
  if (!locationSlug) return null;
  const location = getLocation(locationSlug);
  if (!location) return null;
  if (location.type === "city") return toHub(location, getAllRoutes(), false);
  return toHub(location, getAllRoutes(), true);
}

export function getCityHubForLocation(locationSlug: string): CityHubRecord | null {
  return getCityHubBySlug(buildHubSlug(locationSlug));
}

export function featuredCityHubs(limit = 8): CityHubRecord[] {
  const all = getIndexableCityHubs().filter((hub) => hub.location.type === "city");
  const bySlug = new Map(all.map((hub) => [hub.location.slug, hub]));
  const picked: CityHubRecord[] = [];
  for (const slug of hubPrioritySlugs) {
    const hub = bySlug.get(slug);
    if (hub) picked.push(hub);
  }
  for (const hub of all) {
    if (picked.length >= limit) break;
    if (picked.some((item) => item.slug === hub.slug)) continue;
    picked.push(hub);
  }
  return picked.slice(0, limit);
}

export function missingPriorityHubs(): string[] {
  const existing = new Set(getIndexableCityHubs().map((hub) => hub.location.slug));
  return hubPrioritySlugs.filter((slug) => !existing.has(slug));
}

export function getProvinceHubs(): CityHubRecord[] {
  return getAllCityHubs().filter((hub) => hub.location.type === "city");
}