import { buildRouteContent } from "@/lib/content";
import { jaccardSimilarity, tokenizeForSimilarity } from "@/lib/quality";
import { parseRouteSlug } from "@/lib/route-slug";
import { getAllRoutes, type RouteRecord } from "@/lib/routes";

export type SimilarityBand = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type SimilarityPair = {
  a: string;
  b: string;
  score: number;
  band: SimilarityBand;
  indexableA: boolean;
  indexableB: boolean;
};

function bandFor(score: number): SimilarityBand {
  if (score >= 0.88) return "CRITICAL";
  if (score >= 0.78) return "HIGH";
  if (score >= 0.62) return "MEDIUM";
  return "LOW";
}

function stripNames(text: string, names: string[]): string {
  let next = text.toLocaleLowerCase("tr");
  for (const name of names) {
    next = next.replaceAll(name.toLocaleLowerCase("tr"), " ");
  }
  return next.replaceAll("nakliyat", " ").replaceAll("nakliye", " ").replaceAll("izmir", " ");
}

export function routeSimilarityText(route: RouteRecord): string {
  const content = buildRouteContent(route);
  return stripNames(
    [content.summary, content.insightLead, content.komple, content.parsiyel, content.vehicles].join(" "),
    [route.from.name, route.to.name],
  );
}

function isReversePair(a: string, b: string): boolean {
  const left = parseRouteSlug(a);
  const right = parseRouteSlug(b);
  if (!left || !right) return false;
  return left.fromSlug === right.toSlug && left.toSlug === right.fromSlug;
}

export function analyzeContentSimilarity(routes = getAllRoutes()): SimilarityPair[] {
  const items = routes.map((route) => ({
    route,
    tokens: tokenizeForSimilarity(routeSimilarityText(route)),
  }));
  const pairs: SimilarityPair[] = [];
  for (let i = 0; i < items.length; i += 1) {
    for (let j = i + 1; j < items.length; j += 1) {
      if (isReversePair(items[i].route.slug, items[j].route.slug)) continue;
      const score = jaccardSimilarity(items[i].tokens, items[j].tokens);
      if (score < 0.62) continue;
      pairs.push({
        a: items[i].route.slug,
        b: items[j].route.slug,
        score: Number(score.toFixed(3)),
        band: bandFor(score),
        indexableA: items[i].route.indexable,
        indexableB: items[j].route.indexable,
      });
    }
  }
  return pairs.sort((a, b) => b.score - a.score);
}

export function criticalIndexablePairs(pairs: SimilarityPair[]): SimilarityPair[] {
  return pairs.filter((item) => item.band === "CRITICAL" && item.indexableA && item.indexableB);
}
