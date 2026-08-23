import { company, siteConfig } from "@/lib/company";
import { haulBand } from "@/lib/content";
import { routeDistanceKm } from "@/lib/distance";
import type { RouteRecord } from "@/lib/routes";
import { aTo, den, variantIndex } from "@/lib/utils";
import type { Metadata } from "next";

export function routePairLabel(route: RouteRecord): string {
  return `${route.from.name} ${route.to.name} Evden Eve Nakliyat`;
}

export function routeTitle(route: RouteRecord): string {
  const dest = route.to;
  const origin = route.from;
  const km = routeDistanceKm(origin, dest);
  const haul = haulBand(km);
  const primary = routePairLabel(route);
  const v = variantIndex(route.slug, 3);

  if (dest.economy.includes("turizm") && haul !== "long") {
    return v === 0 ? primary : `${primary} | Yazlık & Eşya Taşıma`;
  }
  if (dest.slug === "istanbul") {
    return v === 0 ? primary : `${primary} | Fiyat Al`;
  }
  if (haul === "long") {
    return v === 0 ? primary : `${primary} | Şehirler Arası`;
  }
  if (haul === "short") {
    return `${primary} | Parça Eşya`;
  }
  if (v === 2) return `${primary} | Fiyat Al`;
  return v === 0 ? primary : `${primary} | Eşya Taşıma`;
}

export function routeDescription(route: RouteRecord): string {
  const dest = route.to;
  const origin = route.from;
  const km = routeDistanceKm(origin, dest);
  const haul = haulBand(km);
  const district = dest.popularDistricts[0] ?? dest.name;
  const v = variantIndex(`${route.slug}-desc`, 3);
  const fromTo = `${den(origin.name)} ${aTo(dest.name)}`;

  if (v === 0) {
    return `${fromTo} evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma. Yaklaşık ${km} km ${origin.region}–${dest.region} hattında şehirler arası taşınma için size özel fiyat alın.`;
  }
  if (v === 1) {
    return `${origin.name} ${dest.name} evden eve nakliyatta yükleme ${origin.popularDistricts[0] ?? origin.name}, teslim ${district} planına göre çıkar. ${haul === "long" ? "Uzun mesafede" : "Bu hatta"} süre trafik koşullarına göre değişir; sabit tarife yayınlanmaz.`;
  }
  return `${origin.name} ${dest.name} evden eve nakliyat ve parça eşya taşıma. ${origin.name} çıkışlı ${dest.region} varışında ev tipi ve kat bilgisiyle güncel fiyat alın.`;
}

export function hubTitle(hub: { location: { name: string } }): string {
  return `${hub.location.name} Evden Eve Nakliyat`;
}

export function hubDescription(hub: {
  location: { name: string; region: string; popularDistricts: string[] };
}): string {
  const district = hub.location.popularDistricts[0];
  if (hub.location.name === "İzmir") {
    return `İzmir evden eve nakliyat: şehir içi, ilçeler arası ve şehirler arası eşya taşıma. Rotanızı seçin, teklif alın.`;
  }
  return `${hub.location.name} evden eve nakliyat: şehir içi taşınma ve ${hub.location.name} çıkışlı/varışlı şehirler arası nakliyat. ${hub.location.region} bölgesinde${district ? ` ${district} ve çevresi` : ""} teslim planı. Rotanızı seçin, teklif alın.`;
}

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, siteConfig.url).toString();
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
    },
  };
}
