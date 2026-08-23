import { buildRouteContent } from "@/lib/content";
import { getRouteHeroMedia } from "@/lib/media";
import { getRelatedRoutes, type RouteRecord } from "@/lib/routes";
import { routeBreadcrumbs } from "@/lib/breadcrumbs";
import { routeDescription, routeTitle } from "@/lib/seo";

export type SeoCompletenessCheck =
  | "title"
  | "description"
  | "h1"
  | "uniqueImage"
  | "routeData"
  | "pricing"
  | "services"
  | "parsiyel"
  | "faq"
  | "cta"
  | "internalLinks"
  | "breadcrumb";

export type SeoCompleteness = {
  score: number;
  checks: Record<SeoCompletenessCheck, boolean>;
  missing: SeoCompletenessCheck[];
};

const WEIGHT: Record<SeoCompletenessCheck, number> = {
  title: 10,
  description: 10,
  h1: 10,
  uniqueImage: 10,
  routeData: 8,
  pricing: 8,
  services: 8,
  parsiyel: 6,
  faq: 8,
  cta: 8,
  internalLinks: 8,
  breadcrumb: 6,
};

export function scoreSeoCompleteness(route: RouteRecord): SeoCompleteness {
  const content = buildRouteContent(route);
  const hero = getRouteHeroMedia(route.from, route.to);
  const title = routeTitle(route);
  const description = routeDescription(route);
  const related = getRelatedRoutes(route, 8);
  const crumbs = routeBreadcrumbs(route);

  const checks: Record<SeoCompletenessCheck, boolean> = {
    title: title.startsWith(`${route.from.name} ${route.to.name} Evden Eve Nakliyat`) && title.length >= 28,
    description: description.length >= 80 && description.includes(route.from.name) && description.includes(route.to.name),
    h1: content.h1 === `${route.from.name} ${route.to.name} Evden Eve Nakliyat`,
    uniqueImage: hero.source === "city" || hero.source === "district",
    routeData: Boolean(content.distanceLabel && content.durationLabel && content.highway),
    pricing: content.priceFactors.length >= 6,
    services: Boolean(content.komple && content.truckCopy && content.vanCopy),
    parsiyel: Boolean(content.parsiyel) && (content.showParsiyelBlock ? Boolean(content.parsiyelTitle) : true),
    faq: content.faqs.length >= 5,
    cta: Boolean(content.formTitle && content.finalTitle && content.priceCta),
    internalLinks: related.length >= 5,
    breadcrumb: crumbs.length >= 2 && crumbs[0].path === "/",
  };

  const missing = (Object.keys(checks) as SeoCompletenessCheck[]).filter((key) => !checks[key]);
  const score = (Object.keys(checks) as SeoCompletenessCheck[]).reduce(
    (sum, key) => sum + (checks[key] ? WEIGHT[key] : 0),
    0,
  );

  return { score, checks, missing };
}
