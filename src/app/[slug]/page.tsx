import { HubPageView } from "@/components/hub/HubPageView";
import { QuoteRequestView } from "@/components/quote/QuoteRequestView";
import { RoutePageView } from "@/components/route/RoutePageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildRouteContent } from "@/lib/content";
import { buildHubContent } from "@/lib/hub-content";
import { getAllCityHubs, getCityHubBySlug } from "@/lib/hubs";
import { company } from "@/lib/company";
import { hubJsonLdGraph, routeJsonLdGraph } from "@/lib/jsonld";
import { legacyDistrictCanonicalPath } from "@/lib/locations";
import { getPlace } from "@/lib/places";
import { getAllProvincePairSlugs, getProvincePairFromSlug } from "@/lib/province-pairs";
import { getLocationMedia, getRouteHeroMedia } from "@/lib/media";
import { locationSelectOptions } from "@/lib/quote";
import { getAllRoutes, getRouteBySlug } from "@/lib/routes";
import {
  absoluteUrl,
  hubDescription,
  hubTitle,
  ogImageForMedia,
  routeDescription,
  routeNakliyatHeading,
  routeTitle,
} from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ origin?: string; destination?: string }>;
};

export function generateStaticParams() {
  const slugs = new Set<string>();
  for (const route of getAllRoutes()) slugs.add(route.slug);
  for (const hub of getAllCityHubs()) slugs.add(hub.slug);
  for (const slug of getAllProvincePairSlugs()) slugs.add(slug);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (route) {
    const title = routeTitle(route);
    const description = routeDescription(route);
    const canonical = `/${route.slug}`;
    const hero = getRouteHeroMedia(route.from, route.to);
    const images = ogImageForMedia(hero.src, hero.alt);
    return {
      title: { absolute: title },
      description,
      alternates: { canonical },
      robots: route.indexable ? { index: true, follow: true } : { index: false, follow: true },
      openGraph: {
        title,
        description,
        url: absoluteUrl(canonical),
        type: "website",
        images,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [hero.src],
      },
    };
  }

  const hub = getCityHubBySlug(slug);
  if (hub) {
    const title = hubTitle(hub);
    const description = hubDescription(hub);
    const nested = hub.location.type === "district" ? legacyDistrictCanonicalPath(hub.location.slug) : null;
    const canonical = nested ?? `/${hub.slug}`;
    const media = getLocationMedia(hub.location);
    const images = ogImageForMedia(media.src, media.alt);
    return {
      title: { absolute: title },
      description,
      alternates: { canonical },
      robots: hub.indexable ? { index: true, follow: true } : { index: false, follow: true },
      openGraph: {
        title,
        description,
        url: absoluteUrl(canonical),
        type: "website",
        images,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [media.src],
      },
    };
  }

  const pair = getProvincePairFromSlug(slug);
  if (pair) {
    const title = `${routeNakliyatHeading(pair.from.name, pair.to.name)} | Yük Taşıma | ${company.companyName}`;
    const description = `${routeNakliyatHeading(pair.from.name, pair.to.name)}: ${pair.from.name} çıkışlı ${pair.to.name} varışlı ticari yük taşıma, komple ve parsiyel nakliye.`;
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: `/${slug}` },
      robots: { index: false, follow: true },
      openGraph: {
        title,
        description,
        url: absoluteUrl(`/${slug}`),
        type: "website",
      },
    };
  }

  return { title: "Sayfa bulunamadı", robots: { index: false, follow: false } };
}

export default async function SlugPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const query = await searchParams;
  const options = locationSelectOptions();
  const catalogSlugs = getAllRoutes().map((route) => route.slug);
  const quoteFrom = query.origin ? getPlace(query.origin.toLowerCase()) : undefined;
  const quoteTo = query.destination ? getPlace(query.destination.toLowerCase()) : undefined;

  const route = getRouteBySlug(slug);
  if (route) {
    const content = buildRouteContent(route);
    return (
      <>
        <JsonLd data={routeJsonLdGraph(route, routeDescription(route))} />
        <RoutePageView
          route={route}
          content={content}
          options={options}
          quoteFrom={quoteFrom?.id}
          quoteTo={quoteTo?.id}
        />
      </>
    );
  }

  const hub = getCityHubBySlug(slug);
  if (hub) {
    const content = buildHubContent(hub);
    return (
      <>
        <JsonLd data={hubJsonLdGraph(hub, hubDescription(hub))} />
        <HubPageView hub={hub} content={content} options={options} catalogSlugs={catalogSlugs} />
      </>
    );
  }

  const pair = getProvincePairFromSlug(slug);
  if (pair) {
    return (
      <QuoteRequestView
        origin={quoteFrom ?? pair.from}
        destination={quoteTo ?? pair.to}
        options={options}
      />
    );
  }

  notFound();
}
