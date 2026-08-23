import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getRouteHeroMedia } from "@/lib/media";
import { routeDistanceKm } from "@/lib/distance";
import { getPopularRoutes, getRouteBySlug } from "@/lib/routes";
import { priorityRoutes } from "@/lib/seo-priority";
import { formatKm } from "@/lib/utils";

export function PopularRoutes() {
  const seen = new Set<string>();
  const routes = [...priorityRoutes.map((slug) => getRouteBySlug(slug)), ...getPopularRoutes()].filter(
    (route): route is NonNullable<typeof route> => {
      if (!route || seen.has(route.slug)) return false;
      seen.add(route.slug);
      return true;
    },
  );

  return (
    <Section id="populer-rotalar" className="bg-sand">
      <SectionHeading
        eyebrow="Popüler rotalar"
        title="En çok aranan nakliyat hatları"
        description="İstanbul, Ankara, İzmir ve sık aranan evden eve hatlar. Rota sayfasında mesafe, süreç ve teklif formu bulunur."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {routes.map((route) => {
          const media = getRouteHeroMedia(route.from, route.to);
          const km = routeDistanceKm(route.from, route.to);
          return (
            <Link
              key={route.slug}
              href={`/${route.slug}`}
              className="group card-lift overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <div className="relative h-36 overflow-hidden">
                <CoverImage src={media.src} alt={media.alt} sizes="(max-width: 1024px) 50vw, 33vw" motion="card" />
                <div className="card-overlay absolute inset-0 bg-gradient-to-t from-navy/70 to-navy/10" />
              </div>
              <div className="p-4">
                <p className="flex items-center justify-between text-base font-semibold text-navy">
                  <span>
                    {route.from.name} → {route.to.name}
                  </span>
                  <span className="btn-arrow text-accent" aria-hidden="true">
                    →
                  </span>
                </p>
                <p className="mt-1 text-sm text-muted">
                  yaklaşık {formatKm(km)} · {route.to.region}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
