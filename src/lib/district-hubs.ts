import { getCities, getLocation, type Location } from "@/lib/locations";
import { districtLandingPath, getAllPlaces, type Place } from "@/lib/places";

/** High-intent districts that may enter the sitemap after quality checks. Others stay reachable but noindex. */
const INDEXABLE_DISTRICT_KEYS = new Set([
  "izmir:bornova",
  "izmir:karabaglar",
  "izmir:karsiyaka",
  "izmir:konak",
  "izmir:buca",
  "izmir:aliaga",
  "izmir:kemalpasa",
  "izmir:cesme",
  "izmir:gaziemir",
  "izmir:torbali",
  "izmir:menemen",
  "istanbul:kadikoy",
  "istanbul:uskudar",
  "istanbul:pendik",
  "istanbul:tuzla",
  "istanbul:kartal",
  "istanbul:sisli",
  "istanbul:besiktas",
  "istanbul:bakirkoy",
  "istanbul:umraniye",
  "istanbul:atasehir",
  "kocaeli:gebze",
  "kocaeli:izmit",
  "kocaeli:darica",
  "kocaeli:dilovasi",
  "mugla:bodrum",
  "mugla:fethiye",
  "mugla:marmaris",
  "antalya:alanya",
  "aydin:kusadasi",
  "aydin:didim",
  "ankara:cankaya",
  "bursa:nilufer",
  "bursa:osmangazi",
]);

export type DistrictLanding = {
  place: Place;
  province: Location;
  path: string;
  indexable: boolean;
};

export function isDistrictIndexable(place: Place): boolean {
  if (place.kind !== "district" || !place.districtKey) return false;
  return INDEXABLE_DISTRICT_KEYS.has(`${place.provinceSlug}:${place.districtKey}`);
}

export function getAllDistrictLandings(): DistrictLanding[] {
  const cities = new Map(getCities().map((city) => [city.slug, city]));
  const landings: DistrictLanding[] = [];
  for (const place of getAllPlaces()) {
    if (place.kind !== "district" || !place.districtKey) continue;
    const province = cities.get(place.provinceSlug) ?? getLocation(place.provinceSlug);
    if (!province) continue;
    landings.push({
      place,
      province,
      path: districtLandingPath(place),
      indexable: isDistrictIndexable(place),
    });
  }
  return landings;
}

export function getIndexableDistrictLandings(): DistrictLanding[] {
  return getAllDistrictLandings().filter((item) => item.indexable);
}

export function getDistrictLanding(provinceSlug: string, districtParam: string): DistrictLanding | null {
  const match = districtParam.match(/^([a-z0-9]+(?:-[a-z0-9]+)*)-nakliyat$/);
  if (!match) return null;
  return (
    getAllDistrictLandings().find(
      (item) => item.place.provinceSlug === provinceSlug && item.place.districtKey === match[1],
    ) ?? null
  );
}
