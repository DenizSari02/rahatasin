import { buildHubSlug, buildRouteSlug } from "@/lib/route-slug";
import { getPlace, placeLabel, type Place } from "@/lib/places";

export type DemandResolution = {
  from: Place;
  to: Place;
  originLabel: string;
  destinationLabel: string;
  seoOriginSlug: string;
  seoDestinationSlug: string;
  catalogSlug: string | null;
  href: string;
  fallback: "catalog" | "quote" | "pair" | "hub";
};

function catalogEndpoint(place: Place): string {
  return place.catalogSlug ?? place.provinceSlug;
}

export function demandQuery(fromId: string, toId: string): string {
  return `origin=${encodeURIComponent(fromId)}&destination=${encodeURIComponent(toId)}`;
}

function resolution(
  from: Place,
  to: Place,
  href: string,
  fallback: DemandResolution["fallback"],
  catalogSlug: string | null,
): DemandResolution {
  return {
    from,
    to,
    originLabel: placeLabel(from),
    destinationLabel: placeLabel(to),
    seoOriginSlug: from.provinceSlug,
    seoDestinationSlug: to.provinceSlug,
    catalogSlug,
    href,
    fallback,
  };
}

export function resolveDemand(fromId: string, toId: string, catalogSlugs: Iterable<string>): DemandResolution | null {
  const from = getPlace(fromId);
  const to = getPlace(toId);
  if (!from || !to) return null;

  if (from.id === to.id) {
    return resolution(from, to, `/${buildHubSlug(from.provinceSlug)}`, "hub", null);
  }

  const catalog = new Set(catalogSlugs);
  const query = demandQuery(from.id, to.id);
  const needsQuery = from.kind === "district" || to.kind === "district";
  const fromEp = catalogEndpoint(from);
  const toEp = catalogEndpoint(to);

  if (fromEp !== toEp) {
    const exact = buildRouteSlug(fromEp, toEp);
    if (catalog.has(exact)) {
      return resolution(
        from,
        to,
        needsQuery ? `/${exact}?${query}` : `/${exact}`,
        "catalog",
        exact,
      );
    }
  }

  if (from.provinceSlug !== to.provinceSlug) {
    const pairSlug = buildRouteSlug(from.provinceSlug, to.provinceSlug);
    const inCatalog = catalog.has(pairSlug);
    return resolution(
      from,
      to,
      needsQuery ? `/${pairSlug}?${query}` : `/${pairSlug}`,
      inCatalog ? "catalog" : "pair",
      pairSlug,
    );
  }

  return resolution(from, to, `/teklif?${query}`, "quote", null);
}

export function buildDemandHref(fromId: string, toId: string, catalogSlugs: Iterable<string>): string | null {
  return resolveDemand(fromId, toId, catalogSlugs)?.href ?? null;
}

export function hrefLooksLikeEmail(href: string): boolean {
  return /^(mailto:|https?:\/\/mail\.|https?:\/\/outlook\.)/i.test(href);
}
