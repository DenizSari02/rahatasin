import { getCityHubForLocation } from "@/lib/hubs";
import type { RouteRecord } from "@/lib/routes";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function homeBreadcrumbs(): BreadcrumbItem[] {
  return [{ name: "Ana Sayfa", path: "/" }];
}

export function aboutBreadcrumbs(): BreadcrumbItem[] {
  return [
    { name: "Ana Sayfa", path: "/" },
    { name: "Hakkımızda", path: "/hakkimizda" },
  ];
}

export function hubBreadcrumbs(hub: { slug: string; location: { name: string } }): BreadcrumbItem[] {
  return [
    { name: "Ana Sayfa", path: "/" },
    { name: `${hub.location.name} Evden Eve Nakliyat`, path: `/${hub.slug}` },
  ];
}

export function districtHubBreadcrumbs(input: {
  provinceName: string;
  provincePath: string;
  districtName: string;
  districtPath: string;
}): BreadcrumbItem[] {
  return [
    { name: "Ana Sayfa", path: "/" },
    { name: `${input.provinceName} Evden Eve Nakliyat`, path: input.provincePath },
    { name: `${input.districtName} Evden Eve Nakliyat`, path: input.districtPath },
  ];
}

export function routeBreadcrumbs(route: RouteRecord): BreadcrumbItem[] {
  const originHub = getCityHubForLocation(route.from.slug);
  const items: BreadcrumbItem[] = [{ name: "Ana Sayfa", path: "/" }];
  if (originHub) {
    items.push({ name: `${originHub.location.name} Evden Eve Nakliyat`, path: `/${originHub.slug}` });
  }
  items.push({
    name: `${route.from.name} ${route.to.name} Evden Eve Nakliyat`,
    path: `/${route.slug}`,
  });
  return items;
}
