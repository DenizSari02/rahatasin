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
  return `${routePairLabel(route)} | Yük Taşıma | ${company.companyName}`;
}

export function routeDescription(route: RouteRecord): string {
  const dest = route.to;
  const origin = route.from;
  const km = routeDistanceKm(origin, dest);
  const haul = haulBand(km);
  const district = dest.popularDistricts[0] ?? dest.name;
  const originDistrict = origin.popularDistricts[0] ?? origin.name;
  const v = variantIndex(`${route.slug}-desc`, 3);
  const primary = routePairLabel(route);
  const fromTo = `${den(origin.name)} ${aTo(dest.name)}`;

  if (v === 0) {
    return `${primary}: ${fromTo} ticari yük taşıma. Yaklaşık ${km} km ${origin.region}–${dest.region} hattında komple, parsiyel ve paletli yük için nakliye teklifi alın.`;
  }
  if (v === 1) {
    return `${primary} sayfasında yükleme ${originDistrict}, teslim ${district} planına göre değerlendirilir. ${haul === "long" ? "Uzun mesafede" : "Bu hatta"} şehirler arası yük taşıma süresi trafik koşullarına göre değişir; sabit tarife yayınlanmaz.`;
  }
  return `${primary}: ticari nakliyat ve yük taşıma. ${origin.name} çıkışlı ${dest.region} varışında yük bilgilerinizi paylaşın; talep ilgili yetkili işletmeye yönlendirilir.`;
}

export function hubTitle(hub: { location: { name: string } }): string {
  return `${locationNakliyatHeading(hub.location.name)} | Ticari Yük Taşıma | ${company.companyName}`;
}

export function hubDescription(hub: {
  location: { name: string; region: string; popularDistricts: string[] };
}): string {
  const name = hub.location.name;
  const district = hub.location.popularDistricts[0];
  const primary = locationNakliyatHeading(name);
  if (name === "İzmir") {
    return `${primary}: İzmir çıkışlı veya varışlı ticari yük talebinizi iletin. Komple, parsiyel ve paletli yük bilgisi yeterlidir; talep ilgili yetkili işletmeye yönlendirilir.`;
  }
  return `${primary}: ${name} çıkışlı veya varışlı ticari yük taşıma. ${hub.location.region} bölgesinde${district ? ` ${district} ve çevresi` : ""} yükleriniz için komple ve parsiyel nakliye teklifi alın.`;
}

export function districtTitle(districtName: string): string {
  return `${locationNakliyatHeading(districtName)} | Ticari Yük Taşıma | ${company.companyName}`;
}

export function districtDescription(districtName: string, provinceName: string): string {
  return `${locationNakliyatHeading(districtName)}: ${provinceName} içinde ${districtName} çıkışlı ve varışlı ticari yük, paletli ürün ve ekipman nakliyesi için teklif alın.`;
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
      images: [{ url: "/images/fallback-truck.webp", alt: "Ticari yük nakliyesi", width: 1200, height: 800 }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.defaultTitle,
      description: siteConfig.defaultDescription,
      images: ["/images/fallback-truck.webp"],
    },
  };
}
