import { company, hasAddress, hasEmail, hasPhone, hasWorkingHours, siteConfig } from "@/lib/company";
import type { BreadcrumbItem } from "@/lib/breadcrumbs";
import { aboutBreadcrumbs, hubBreadcrumbs, routeBreadcrumbs } from "@/lib/breadcrumbs";
import { absoluteUrl } from "@/lib/seo";
import type { RouteRecord } from "@/lib/routes";

export function localBusinessJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Organization", "MovingCompany", "LocalBusiness"],
    "@id": `${siteConfig.url}/#business`,
    name: company.companyName,
    image: absoluteUrl("/logo.svg"),
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressRegion: company.region,
      addressCountry: "TR",
      ...(hasAddress() ? { streetAddress: company.address } : {}),
    },
    areaServed: {
      "@type": "Country",
      name: "Türkiye",
    },
  };

  if (hasPhone()) data.telephone = company.phone;
  if (hasEmail()) data.email = company.email;
  if (hasWorkingHours()) data.openingHours = company.workingHours;

  return data;
}

export function serviceJsonLd(route: {
  from: { name: string };
  to: { name: string };
  slug: string;
}, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${route.from.name} ${route.to.name} Nakliyat`,
    serviceType: "Evden eve nakliyat",
    provider: {
      "@id": `${siteConfig.url}/#business`,
    },
    areaServed: [
      { "@type": "City", name: route.from.name },
      { "@type": "City", name: route.to.name },
    ],
    description,
    url: absoluteUrl(`/${route.slug}`),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function homeBreadcrumbJsonLd() {
  return breadcrumbJsonLd([{ name: "Ana Sayfa", path: "/" }]);
}

export function routeJsonLdGraph(
  route: RouteRecord,
  description: string,
  crumbs: BreadcrumbItem[] = routeBreadcrumbs(route),
) {
  return {
    "@context": "https://schema.org",
    "@graph": [localBusinessJsonLd(), serviceJsonLd(route, description), breadcrumbJsonLd(crumbs)],
  };
}

export function hubJsonLdGraph(
  hub: { location: { name: string }; slug: string },
  description: string,
  crumbs: BreadcrumbItem[] = hubBreadcrumbs(hub),
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      localBusinessJsonLd(),
      {
        "@type": "Service",
        name: `${hub.location.name} Nakliyat`,
        serviceType: "Evden eve nakliyat",
        provider: { "@id": `${siteConfig.url}/#business` },
        areaServed: { "@type": "City", name: hub.location.name },
        description,
        url: absoluteUrl(hub.slug.startsWith("/") ? hub.slug : `/${hub.slug}`),
      },
      breadcrumbJsonLd(crumbs),
    ],
  };
}

export function contactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "İletişim",
    url: absoluteUrl("/iletisim"),
    mainEntity: {
      "@id": `${siteConfig.url}/#business`,
    },
  };
}

export function aboutJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      localBusinessJsonLd(),
      {
        "@type": "AboutPage",
        name: "Hakkımızda",
        url: absoluteUrl("/hakkimizda"),
        description:
          "RahaTaşın'ı tanıyın. Şehir içi ve şehirler arası evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma.",
        mainEntity: {
          "@id": `${siteConfig.url}/#business`,
        },
      },
      breadcrumbJsonLd(aboutBreadcrumbs()),
    ],
  };
}
