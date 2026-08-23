import { buildRouteContent } from "@/lib/content";
import { COMMERCIAL_CORE } from "@/lib/route-catalog";
import { getRouteHeroMedia } from "@/lib/media";
import { jaccardSimilarity, tokenizeForSimilarity } from "@/lib/quality";
import { parseRouteSlug } from "@/lib/route-slug";
import { isPriorityHub, isPriorityRoute, priorityRoutes } from "@/lib/seo-priority";
import type { RouteRecord } from "@/lib/routes";

export type LaunchTier = 1 | 2 | 3;

export const LAUNCH_TIER1_MAX = 180;
export const LAUNCH_SCORE_FLOOR = 56;
const CRITICAL_SIMILARITY = 0.88;

const EXTRA_MUST_KEEP = [
  "izmir-fethiye-nakliyat",
  "istanbul-bodrum-nakliyat",
  "antalya-istanbul-nakliyat",
] as const;

const PREFERRED_CANDIDATES = [
  "izmir-adana-nakliyat",
  "izmir-gaziantep-nakliyat",
  "izmir-antalya-nakliyat",
  "izmir-bursa-nakliyat",
  "izmir-mugla-nakliyat",
  "izmir-denizli-nakliyat",
] as const;

export const LAUNCH_MUST_KEEP: string[] = [...new Set([...priorityRoutes, ...EXTRA_MUST_KEEP])];

function clamp(score: number): number {
  return Math.max(0, Math.min(100, Math.round(score)));
}

function stripNames(text: string, names: string[]): string {
  let next = text.toLocaleLowerCase("tr");
  for (const name of names) {
    next = next.replaceAll(name.toLocaleLowerCase("tr"), " ");
  }
  return next.replaceAll("nakliyat", " ").replaceAll("nakliye", " ");
}

function uniquenessScore(route: RouteRecord): number {
  let score = 0;
  for (const loc of [route.from, route.to]) {
    if (loc.description.trim().length >= 140) score += 5;
    else if (loc.description.trim().length >= 90) score += 3;
    if (loc.arrivalNotes.trim().length >= 40) score += 3;
    if (loc.highway.trim()) score += 2;
    if ((loc.industrialAreas?.length ?? 0) > 0) score += 2;
    if (loc.popularDistricts.length >= 3) score += 2;
    if (loc.economy.length > 0) score += 1;
  }
  return Math.min(28, score);
}

function photoScore(route: RouteRecord): number {
  const hero = getRouteHeroMedia(route.from, route.to);
  if (hero.source === "district") return 18;
  if (hero.source === "city") return 16;
  if (hero.source === "region") return 2;
  return 0;
}

function commercialImportance(route: RouteRecord): number {
  let score = 0;
  if (isPriorityRoute(route.slug) || LAUNCH_MUST_KEEP.includes(route.slug)) score += 18;
  else if (route.priority >= 90) score += 12;
  else if (route.priority >= 70) score += 7;
  const coreCount = Number(COMMERCIAL_CORE.has(route.from.slug)) + Number(COMMERCIAL_CORE.has(route.to.slug));
  if (coreCount === 2) score += 10;
  else if (coreCount === 1) score += 5;
  score += Math.min(8, Math.round(route.commercialScore / 16));
  return Math.min(30, score);
}

function internalLinkStrength(route: RouteRecord): number {
  let score = 0;
  if (isPriorityRoute(route.slug)) score += 8;
  if (isPriorityHub(route.from.slug) || isPriorityHub(route.to.slug)) score += 5;
  if (route.from.slug === "izmir" || route.to.slug === "izmir") score += 3;
  return Math.min(14, score);
}

export function launchRouteScore(route: RouteRecord): number {
  const quality = (Math.max(0, Math.min(100, route.qualityScore)) / 100) * 24;
  const opportunity = (Math.max(0, Math.min(100, route.opportunityScore)) / 100) * 24;
  return clamp(quality + opportunity + uniquenessScore(route) + photoScore(route) + commercialImportance(route) + internalLinkStrength(route));
}

function isReversePair(a: string, b: string): boolean {
  const left = parseRouteSlug(a);
  const right = parseRouteSlug(b);
  if (!left || !right) return false;
  return left.fromSlug === right.toSlug && left.toSlug === right.fromSlug;
}

function routeTokens(route: RouteRecord): Set<string> {
  const content = buildRouteContent(route);
  return tokenizeForSimilarity(
    stripNames(
      [content.summary, content.insightLead, content.komple, content.parsiyel, content.vehicles].join(" "),
      [route.from.name, route.to.name],
    ),
  );
}

function conflictsWithSelected(
  candidate: RouteRecord,
  selected: RouteRecord[],
  tokens: Map<string, Set<string>>,
): boolean {
  const left = tokens.get(candidate.slug);
  if (!left) return false;
  for (const other of selected) {
    if (isReversePair(candidate.slug, other.slug)) continue;
    const right = tokens.get(other.slug);
    if (!right) continue;
    if (jaccardSimilarity(left, right) >= CRITICAL_SIMILARITY) return true;
  }
  return false;
}

export function assignLaunchTiers(routes: RouteRecord[]): {
  tierBySlug: Map<string, LaunchTier>;
  scoreBySlug: Map<string, number>;
} {
  const scoreBySlug = new Map<string, number>();
  const eligible = routes.filter((route) => route.qualityEligible);
  for (const route of routes) {
    scoreBySlug.set(route.slug, launchRouteScore(route));
  }

  const bySlug = new Map(eligible.map((route) => [route.slug, route]));
  const selected: RouteRecord[] = [];
  const seen = new Set<string>();

  for (const slug of LAUNCH_MUST_KEEP) {
    const route = bySlug.get(slug);
    if (!route || seen.has(slug)) continue;
    selected.push(route);
    seen.add(slug);
  }

  const tokens = new Map(eligible.map((route) => [route.slug, routeTokens(route)]));

  for (const slug of PREFERRED_CANDIDATES) {
    if (selected.length >= LAUNCH_TIER1_MAX) break;
    const route = bySlug.get(slug);
    if (!route || seen.has(slug)) continue;
    if (conflictsWithSelected(route, selected, tokens)) continue;
    selected.push(route);
    seen.add(slug);
  }

  const rest = eligible
    .filter((route) => !seen.has(route.slug))
    .sort((a, b) => (scoreBySlug.get(b.slug) ?? 0) - (scoreBySlug.get(a.slug) ?? 0) || b.opportunityScore - a.opportunityScore);

  for (const route of rest) {
    if (selected.length >= LAUNCH_TIER1_MAX) break;
    const score = scoreBySlug.get(route.slug) ?? 0;
    if (score < LAUNCH_SCORE_FLOOR) break;
    if (conflictsWithSelected(route, selected, tokens)) continue;
    selected.push(route);
    seen.add(route.slug);
  }

  const tier1 = new Set(selected.map((route) => route.slug));
  const eligibleSet = new Set(eligible.map((route) => route.slug));
  const tierBySlug = new Map<string, LaunchTier>();
  for (const route of routes) {
    if (tier1.has(route.slug)) tierBySlug.set(route.slug, 1);
    else if (eligibleSet.has(route.slug)) tierBySlug.set(route.slug, 2);
    else tierBySlug.set(route.slug, 3);
  }

  return { tierBySlug, scoreBySlug };
}

export function applyLaunchIndexPolicy(routes: RouteRecord[]): void {
  const { tierBySlug, scoreBySlug } = assignLaunchTiers(routes);
  for (const route of routes) {
    const tier = tierBySlug.get(route.slug) ?? 3;
    route.launchTier = tier;
    route.launchScore = scoreBySlug.get(route.slug) ?? 0;
    route.indexable = tier === 1;
  }
}
