import { COMMERCIAL_CORE } from "@/lib/route-catalog";
import { routeDistanceKm } from "@/lib/distance";
import {
  commercialTier,
  isMetroLocation,
  logisticsTier,
  populationTier,
} from "@/lib/location-tiers";
import type { Location } from "@/lib/locations";
import { getRouteHeroMedia } from "@/lib/media";
import { MAJOR_SLUGS } from "@/lib/quality";
import { gscImpressionsForRoute } from "@/lib/search-console";
import { isPriorityRoute } from "@/lib/seo-priority";
import { buildRouteSlug } from "@/lib/route-slug";

export const OPPORTUNITY_INDEX_THRESHOLD = 78;

function clamp(score: number): number {
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function routeOpportunityScore(
  from: Location,
  to: Location,
  options: { qualityScore?: number; priority?: number } = {},
): number {
  let score = 8;
  const pop = (populationTier(from) + populationTier(to)) / 20;
  const com = (commercialTier(from) + commercialTier(to)) / 20;
  const log = (logisticsTier(from) + logisticsTier(to)) / 20;
  score += pop * 18;
  score += com * 16;
  score += log * 14;

  const metroCount = Number(isMetroLocation(from)) + Number(isMetroLocation(to));
  if (metroCount === 2) score += 12;
  else if (metroCount === 1) score += 6;

  const industrial =
    from.economy.includes("sanayi") ||
    to.economy.includes("sanayi") ||
    (from.industrialAreas?.length ?? 0) > 0 ||
    (to.industrialAreas?.length ?? 0) > 0;
  if (industrial) score += 6;

  if (from.economy.includes("turizm") || to.economy.includes("turizm")) score += 4;

  const hero = getRouteHeroMedia(from, to);
  if (hero.source === "city" || hero.source === "district") score += 8;
  else if (hero.source === "region") score += 2;
  else score -= 10;

  const quality = options.qualityScore ?? 0;
  score += (Math.max(0, Math.min(100, quality)) / 100) * 12;

  const km = routeDistanceKm(from, to);
  if (km >= 80 && km <= 950) score += 6;
  else if (km >= 40) score += 3;

  const slug = buildRouteSlug(from.slug, to.slug);
  const impressions = gscImpressionsForRoute(slug);
  if (impressions >= 200) score += 8;
  else if (impressions >= 50) score += 4;

  if (isPriorityRoute(slug) || (options.priority ?? 0) >= 90) score += 10;
  else if ((options.priority ?? 0) >= 70) score += 4;

  if (from.type === "district" && to.type === "district") score -= 28;

  const bothCore = COMMERCIAL_CORE.has(from.slug) && COMMERCIAL_CORE.has(to.slug);
  if (!bothCore && from.type === "city" && to.type === "city") score -= 8;

  if (from.region === to.region && !MAJOR_SLUGS.has(from.slug) && !MAJOR_SLUGS.has(to.slug)) {
    score -= 6;
  }

  return clamp(score);
}
