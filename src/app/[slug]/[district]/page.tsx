import { HubPageView } from "@/components/hub/HubPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { districtHubBreadcrumbs } from "@/lib/breadcrumbs";
import { getAllDistrictLandings, getDistrictLanding } from "@/lib/district-hubs";
import { buildDistrictHubContent } from "@/lib/hub-content";
import { getCityHubBySlug } from "@/lib/hubs";
import { hubJsonLdGraph } from "@/lib/jsonld";
import { getLocationMedia } from "@/lib/media";
import { getLocation } from "@/lib/locations";
import { locationSelectOptions } from "@/lib/quote";
import { getAllRoutes } from "@/lib/routes";
import { buildHubSlug } from "@/lib/route-slug";
import { absoluteUrl, districtDescription, districtTitle, ogImageForMedia } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string; district: string }>;
};

export function generateStaticParams() {
  return getAllDistrictLandings().map((item) => ({
    slug: item.place.provinceSlug,
    district: `${item.place.districtKey}-nakliyat`,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, district } = await params;
  const landing = getDistrictLanding(slug, district);
  if (!landing) return { title: "Sayfa bulunamadı", robots: { index: false, follow: false } };
  const title = districtTitle(landing.place.name);
  const description = districtDescription(landing.place.name, landing.province.name);
  const canonical = landing.path;
  const districtKey = landing.place.districtKey;
  const loc = (districtKey ? getLocation(districtKey) : undefined) ?? landing.province;
  const media = getLocationMedia(loc);
  const images = ogImageForMedia(media.src, media.alt);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: landing.indexable ? { index: true, follow: true } : { index: false, follow: true },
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

export default async function DistrictLandingPage({ params }: Props) {
  const { slug, district } = await params;
  const landing = getDistrictLanding(slug, district);
  if (!landing) notFound();
  const hub = getCityHubBySlug(buildHubSlug(landing.province.slug));
  if (!hub) notFound();
  const content = buildDistrictHubContent(hub, landing.place.name, landing.province.name);
  const options = locationSelectOptions();
  const catalogSlugs = getAllRoutes().map((route) => route.slug);
  const crumbs = districtHubBreadcrumbs({
    provinceName: landing.province.name,
    provincePath: `/${buildHubSlug(landing.province.slug)}`,
    districtName: landing.place.name,
    districtPath: landing.path,
  });

  return (
    <>
      <JsonLd
        data={hubJsonLdGraph(
          { location: { name: landing.place.name }, slug: landing.path.replace(/^\//, "") },
          districtDescription(landing.place.name, landing.province.name),
          crumbs,
        )}
      />
      <HubPageView
        hub={hub}
        content={content}
        options={options}
        catalogSlugs={catalogSlugs}
        district={landing.place}
      />
    </>
  );
}
