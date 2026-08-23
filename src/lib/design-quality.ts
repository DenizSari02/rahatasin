import type { LocationMedia } from "@/lib/media";
import type { RouteContent } from "@/lib/content";
import type { RouteRecord } from "@/lib/routes";
import { getRelatedRoutes } from "@/lib/routes";

export type DesignCheckId =
  | "uniqueHero"
  | "heroContent"
  | "routeSummary"
  | "serviceSection"
  | "priceSection"
  | "faq"
  | "cta"
  | "form"
  | "relatedRoutes";

export type RouteDesignCompleteness = {
  score: number;
  complete: boolean;
  missing: DesignCheckId[];
  checks: Record<DesignCheckId, boolean>;
};

const WEIGHT: Record<DesignCheckId, number> = {
  uniqueHero: 16,
  heroContent: 12,
  routeSummary: 10,
  serviceSection: 12,
  priceSection: 12,
  faq: 10,
  cta: 8,
  form: 10,
  relatedRoutes: 10,
};

export function scoreRouteDesign(
  route: RouteRecord,
  content: RouteContent,
  hero: LocationMedia,
): RouteDesignCompleteness {
  const related = getRelatedRoutes(route, 6);
  const checks: Record<DesignCheckId, boolean> = {
    uniqueHero: hero.source === "city" || hero.source === "district",
    heroContent: Boolean(content.h1 && content.heroLead && content.h1.includes(route.from.name)),
    routeSummary: Boolean(content.distanceLabel && content.durationLabel),
    serviceSection: Boolean(content.komple && content.parsiyel && content.truckCopy && content.vanCopy),
    priceSection: content.priceFactors.length >= 6,
    faq: content.faqs.length >= 5,
    cta: Boolean(content.splitCta && content.finalTitle),
    form: Boolean(content.formTitle),
    relatedRoutes: related.length >= 4,
  };

  const missing = (Object.keys(checks) as DesignCheckId[]).filter((key) => !checks[key]);
  const score = (Object.keys(checks) as DesignCheckId[]).reduce(
    (sum, key) => sum + (checks[key] ? WEIGHT[key] : 0),
    0,
  );

  return { score, complete: missing.length === 0, missing, checks };
}
