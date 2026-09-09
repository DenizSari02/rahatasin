import { company, hasAddress, hasEmail, hasPhone, platformCopy, siteConfig } from "@/lib/company";
import type { BreadcrumbItem } from "@/lib/breadcrumbs";
import { aboutBreadcrumbs, hubBreadcrumbs, routeBreadcrumbs } from "@/lib/breadcrumbs";
import { absoluteUrl } from "@/lib/seo";
import type { RouteRecord } from "@/lib/routes";

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;

export function organizationJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: company.companyName,
    legalName: company.legalName,
    description: platformCopy.role,
    image: absoluteUrl("/logo.svg"),
    logo: absoluteUrl("/logo.svg"),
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

  return data;
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: company.companyName,
    url: siteConfig.url,
    description: platformCopy.role,
    inLanguage: "tr-TR",
    publisher: {
      "@id": organizationId,
    },
  };
}

export function homeJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationJsonLd(), websiteJsonLd(), homeBreadcrumbJsonLd()],
  };
}

export function serviceJsonLd(
  route: {
    from: { name: string };
    to: { name: string };
    slug: string;
  },
  description: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${route.from.name} ${route.to.name} ticari yük talebi`,
    serviceType: "Ticari yük talebi yönlendirme",
    provider: {
      "@id": organizationId,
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
    "@graph": [organizationJsonLd(), serviceJsonLd(route, description), breadcrumbJsonLd(crumbs)],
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
      organizationJsonLd(),
      {
        "@type": "Service",
        name: `${hub.location.name} ticari yük talebi`,
        serviceType: "Ticari yük talebi yönlendirme",
        provider: { "@id": organizationId },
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
      "@id": organizationId,
    },
  };
}

export function aboutJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      {
        "@type": "AboutPage",
        name: "Hakkımızda",
        url: absoluteUrl("/hakkimizda"),
        description: platformCopy.role,
        mainEntity: {
          "@id": organizationId,
        },
      },
      breadcrumbJsonLd(aboutBreadcrumbs()),
    ],
  };
}
