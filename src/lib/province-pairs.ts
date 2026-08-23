import { TURKEY_CITIES } from "@/data/turkey-cities";
import { getPlace, type Place } from "@/lib/places";
import { buildRouteSlug, parseRouteSlug } from "@/lib/route-slug";

export function getAllProvincePairSlugs(): string[] {
  const slugs: string[] = [];
  for (const from of TURKEY_CITIES) {
    for (const to of TURKEY_CITIES) {
      if (from.slug === to.slug) continue;
      slugs.push(buildRouteSlug(from.slug, to.slug));
    }
  }
  return slugs;
}

export function getProvincePairFromSlug(slug: string): { from: Place; to: Place } | null {
  const parsed = parseRouteSlug(slug);
  if (!parsed) return null;
  const from = getPlace(parsed.fromSlug);
  const to = getPlace(parsed.toSlug);
  if (!from || !to) return null;
  if (from.kind !== "city" || to.kind !== "city") return null;
  if (from.id === to.id) return null;
  return { from, to };
}
