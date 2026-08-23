import { GEO_COORDS } from "@/data/geo-coordinates";
import { involvesIzmir, type Location } from "@/lib/locations";

function haversineKm(a: readonly [number, number], b: readonly [number, number]): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const lat1 = toRad(a[0]);
  const lat2 = toRad(b[0]);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}

function coordsFor(location: Location): readonly [number, number] | undefined {
  return GEO_COORDS[location.slug] ?? (location.parentSlug ? GEO_COORDS[location.parentSlug] : undefined);
}

export function routeDistanceKm(from: Location, to: Location): number {
  if (from.slug === to.slug) return 0;
  if (involvesIzmir(from, to)) {
    return from.slug === "izmir" ? to.distanceFromIzmirKm : from.distanceFromIzmirKm;
  }
  const a = coordsFor(from);
  const b = coordsFor(to);
  if (a && b) {
    const road = Math.round(haversineKm(a, b) * 1.28);
    return Math.max(20, Math.round(road / 10) * 10);
  }
  const delta = Math.abs(from.distanceFromIzmirKm - to.distanceFromIzmirKm);
  return Math.max(40, Math.round((delta + 80) / 10) * 10);
}

export function corridorLabel(from: Location, to: Location): string {
  if (involvesIzmir(from, to)) {
    return from.slug === "izmir" ? to.highway : from.highway;
  }
  if (from.region === to.region) {
    return `${from.region} içi ${from.name}–${to.name} kara hattı`;
  }
  return `${from.name}–${to.name} kara güzergâhı (${from.region}–${to.region})`;
}
