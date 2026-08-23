import { company, siteConfig } from "@/lib/company";
import { haulBand } from "@/lib/content";
import { routeDistanceKm } from "@/lib/distance";
import type { RouteRecord } from "@/lib/routes";
import { aTo, den, variantIndex } from "@/lib/utils";
import type { Metadata } from "next";

export function locationNakliyatHeading(name: string): string {
  return `${name} Nakliyat`;
}

export function routeNakliyatHeading(fromName: string, toName: string): string {
  return `${fromName} ${toName} Nakliyat`;
}

export function brandedTitle(primary: string): string {
  if (primary.includes(company.companyName)) return primary;
  return `${primary} | ${company.companyName}`;
}

export function routePairLabel(route: RouteRecord): string {
  return routeNakliyatHeading(route.from.name, route.to.name);
}

export function routeTitle(route: RouteRecord): string {
  return brandedTitle(routePairLabel(route));
}

export function routeDescription(route: RouteRecord): string {
  const dest = route.to;
  const origin = route.from;
  const km = routeDistanceKm(origin, dest);
  const haul = haulBand(km);
  const district = dest.popularDistricts[0] ?? dest.name;
  const v = variantIndex(`${route.slug}-desc`, 3);
  const primary = routePairLabel(route);
  const fromTo = `${den(origin.name)} ${aTo(dest.name)}`;

  if (v === 0) {
    return `${primary}: ${fromTo} evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma. Yaklaşık ${km} km ${origin.region}–${dest.region} hattında şehirler arası taşınma için size özel fiyat alın.`;
  }
  if (v === 1) {
    return `${primary} sayfasında yükleme ${origin.popularDistricts[0] ?? origin.name}, teslim ${district} planına göre çıkar. Evden eve nakliyat ve eşya taşımada süre ${haul === "long" ? "uzun mesafede" : "bu hatta"} trafik koşullarına göre değişir; sabit tarife yayınlanmaz.`;
  }
  return `${primary}: evden eve nakliyat ve parça eşya taşıma. ${origin.name} çıkışlı ${dest.region} varışında ev tipi ve kat bilgisiyle güncel fiyat alın.`;
}

export function hubTitle(hub: { location: { name: string } }): string {
  return brandedTitle(locationNakliyatHeading(hub.location.name));
}

export function hubDescription(hub: {
  location: { name: string; region: string; popularDistricts: string[] };
}): string {
  const name = hub.location.name;
  const district = hub.location.popularDistricts[0];
  const primary = locationNakliyatHeading(name);
  if (name === "İzmir") {
    return `${primary}: şehir içi, ilçeler arası ve şehirler arası evden eve nakliyat, parça eşya ve eşya taşıma. Rotanızı seçin, teklif alın.`;
  }
  return `${primary}: şehir içi taşınma ve ${name} çıkışlı/varışlı şehirler arası evden eve nakliyat. ${hub.location.region} bölgesinde${district ? ` ${district} ve çevresi` : ""} teslim planı. Rotanızı seçin, teklif alın.`;
}

export function districtTitle(districtName: string): string {
  return brandedTitle(locationNakliyatHeading(districtName));
}

export function districtDescription(districtName: string, provinceName: string): string {
  return `${locationNakliyatHeading(districtName)}: ${provinceName} içinde ${districtName} çıkışlı ve varışlı şehir içi, ilçeler arası ve şehirler arası evden eve nakliyat, parça eşya ve eşya taşıma için teklif alın.`;
}

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, siteConfig.url).toString();
}

export function ogImageForMedia(src: string, alt: string) {
  return [{ url: src, alt, width: 1200, height: 800 }];
}

export function homeMetadata(): Metadata {
  return {
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    alternates: { canonical: "/" },
    openGraph: {
      title: siteConfig.defaultTitle,
      description: siteConfig.defaultDescription,
      url: "/",
      siteName: company.companyName,
      locale: siteConfig.locale,
      type: "website",
      images: [{ url: "/images/home-hero.webp", alt: "Evden eve nakliyat", width: 1200, height: 800 }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.defaultTitle,
      description: siteConfig.defaultDescription,
      images: ["/images/home-hero.webp"],
    },
  };
}
