import { TURKEY_CITIES, LEGACY_DISTRICT_CATALOG } from "@/data/turkey-cities";
import { DISTRICTS_BY_PROVINCE } from "@/data/turkey-districts";
import type { LocationOption } from "@/lib/constants";
import { slugifyTr } from "@/lib/utils";

export type PlaceKind = "city" | "district";

export type Place = {
  id: string;
  kind: PlaceKind;
  name: string;
  provinceSlug: string;
  provinceName: string;
  districtKey?: string;
  searchText: string;
  catalogSlug?: string;
};

const DISTRICT_PREFIX = "d:";

function fold(value: string): string {
  return value
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function districtPlaceId(provinceSlug: string, districtKey: string): string {
  return `${DISTRICT_PREFIX}${provinceSlug}:${districtKey}`;
}

export function isDistrictPlaceId(id: string): boolean {
  return id.startsWith(DISTRICT_PREFIX);
}

function cityPlace(slug: string, name: string): Place {
  return {
    id: slug,
    kind: "city",
    name,
    provinceSlug: slug,
    provinceName: name,
    searchText: fold(`${name} ${slug} il`),
    catalogSlug: slug,
  };
}

function districtPlace(provinceSlug: string, provinceName: string, name: string): Place {
  const districtKey = slugifyTr(name);
  const catalogSlug = LEGACY_DISTRICT_CATALOG[districtKey] === provinceSlug ? districtKey : undefined;
  return {
    id: districtPlaceId(provinceSlug, districtKey),
    kind: "district",
    name,
    provinceSlug,
    provinceName,
    districtKey,
    searchText: fold(`${name} ${provinceName} ${districtKey} ${provinceSlug} ilce`),
    catalogSlug,
  };
}

let cachedPlaces: Place[] | null = null;
let cachedById: Map<string, Place> | null = null;

function buildPlaces(): Place[] {
  const places: Place[] = TURKEY_CITIES.map((city) => cityPlace(city.slug, city.name));
  const cityBySlug = new Map(TURKEY_CITIES.map((city) => [city.slug, city]));

  for (const [provinceSlug, names] of Object.entries(DISTRICTS_BY_PROVINCE)) {
    const province = cityBySlug.get(provinceSlug);
    if (!province) {
      throw new Error(`District list province missing from cities: ${provinceSlug}`);
    }
    for (const name of names) {
      places.push(districtPlace(province.slug, province.name, name));
    }
  }

  return places;
}

export function getAllPlaces(): Place[] {
  if (!cachedPlaces) cachedPlaces = buildPlaces();
  return cachedPlaces;
}

function byId(): Map<string, Place> {
  if (!cachedById) {
    cachedById = new Map(getAllPlaces().map((place) => [place.id, place]));
  }
  return cachedById;
}

export function getPlace(id: string): Place | undefined {
  if (!id) return undefined;
  const key = id.trim().toLowerCase();
  const direct = byId().get(key);
  if (direct) return direct;

  const uniqueDistrict = getAllPlaces().filter(
    (place) => place.kind === "district" && (place.districtKey === key || place.catalogSlug === key),
  );
  if (uniqueDistrict.length === 1) return uniqueDistrict[0];
  return undefined;
}

export function placeLabel(place: Place): string {
  if (place.kind === "city") return place.name;
  return `${place.name}, ${place.provinceName}`;
}

export function placeKindLabel(place: Place): string {
  return place.kind === "city" ? "İl" : "İlçe";
}

export function placeSecondary(place: Place): string {
  if (place.kind === "city") return "İl";
  return `${place.provinceName} · İlçe`;
}

export function districtsOfProvince(provinceSlug: string): Place[] {
  return getAllPlaces().filter((place) => place.kind === "district" && place.provinceSlug === provinceSlug);
}

export type PlaceSearchOptions = {
  limit?: number;
  provinceSlug?: string;
  kinds?: PlaceKind[];
};

export function searchPlaces(query: string, limitOrOptions: number | PlaceSearchOptions = 12): Place[] {
  const opts: PlaceSearchOptions = typeof limitOrOptions === "number" ? { limit: limitOrOptions } : limitOrOptions;
  const limit = opts.limit ?? 12;
  const q = fold(query.trim());
  let places = getAllPlaces();
  if (opts.kinds?.length) places = places.filter((place) => opts.kinds!.includes(place.kind));
  if (opts.provinceSlug) {
    places = places.filter((place) => place.provinceSlug === opts.provinceSlug && place.kind === "district");
  }

  if (!q) {
    if (opts.provinceSlug) return places.slice(0, Math.max(limit, places.length));
    return places.filter((place) => place.kind === "city").slice(0, limit);
  }

  const scored: Array<{ place: Place; score: number }> = [];
  for (const place of places) {
    const nameFold = fold(place.name);
    const slugFold = fold(place.districtKey ?? place.provinceSlug);
    const hay = `${place.searchText} ${slugFold}`;
    if (!hay.includes(q) && !nameFold.includes(q) && !slugFold.startsWith(q)) continue;
    let score = 0;
    if (nameFold === q || slugFold === q) score += 100;
    else if (nameFold.startsWith(q) || slugFold.startsWith(q)) score += 80;
    else if (hay.startsWith(q)) score += 50;
    else score += 20;
    if (place.kind === "city") score += 12;
    scored.push({ place, score });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.place.kind !== b.place.kind) return a.place.kind === "city" ? -1 : 1;
    return a.place.name.localeCompare(b.place.name, "tr");
  });

  return scored.slice(0, limit).map((item) => item.place);
}

export function locationSelectOptions(): LocationOption[] {
  return getAllPlaces().map((place) => ({
    id: place.id,
    slug: place.id,
    name: placeLabel(place),
    kind: place.kind,
    provinceSlug: place.provinceSlug,
    provinceName: place.provinceName,
    search: place.searchText,
  }));
}

export function districtCount(): number {
  return getAllPlaces().filter((place) => place.kind === "district").length;
}

export function foldTr(value: string): string {
  return fold(value);
}

export function districtLandingPath(place: Place): string {
  if (place.kind !== "district" || !place.districtKey) return `/${place.provinceSlug}-nakliyat`;
  return `/${place.provinceSlug}/${place.districtKey}-nakliyat`;
}

export function parseDistrictLanding(provinceSlug: string, districtParam: string): Place | undefined {
  const match = districtParam.match(/^([a-z0-9]+(?:-[a-z0-9]+)*)-nakliyat$/);
  if (!match) return undefined;
  return getPlace(districtPlaceId(provinceSlug, match[1]));
}
