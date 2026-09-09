import {
  locationImagesBySlug,
  regionImagesBySlug,
  sharedImagesBySlug,
  type LocationImageRecord,
} from "@/data/image-sources";
import type { Location, Region } from "@/lib/locations";

export type MediaSource = "district" | "city" | "region" | "fallback";

export type LocationMedia = {
  src: string;
  alt: string;
  source: MediaSource;
  record?: LocationImageRecord;
};

const REGION_FILE_SLUG: Record<Region, string> = {
  Ege: "ege",
  Marmara: "marmara",
  "İç Anadolu": "ic-anadolu",
  Akdeniz: "akdeniz",
  Karadeniz: "karadeniz",
  "Doğu Anadolu": "dogu",
  "Güneydoğu Anadolu": "guneydogu",
};

function sharedFile(slug: string, fallback: string): string {
  return sharedImagesBySlug.get(slug)?.file ?? fallback;
}

export const FALLBACK_IMAGE = sharedFile("fallback-truck", "/images/fallback-truck.webp");
export const HOME_HERO_IMAGE = sharedFile("fallback-truck", "/images/fallback-truck.webp");
export const WHY_US_IMAGE = sharedFile("service-vehicles", "/images/services/vehicles.webp");
export const CONTENT_LOADING_IMAGE = sharedFile("content-loading", "/images/content-loading.webp");

export const SERVICE_IMAGES = {
  komple: sharedFile("service-komple", "/images/services/komple.webp"),
  parsiyel: sharedFile("service-parsiyel", "/images/services/parsiyel.webp"),
  vehicles: sharedFile("service-vehicles", "/images/services/vehicles.webp"),
  intercity: sharedFile("service-intercity", "/images/services/intercity.webp"),
} as const;

export const ABOUT_IMAGES = {
  hero: sharedFile("fallback-truck", "/images/fallback-truck.webp"),
  household: sharedFile("content-loading", "/images/content-loading.webp"),
  commercial: sharedFile("why-us", "/images/why-us.webp"),
  fullLoad: sharedFile("service-komple", "/images/services/komple.webp"),
  partial: sharedFile("service-parsiyel", "/images/services/parsiyel.webp"),
  vision: sharedFile("service-intercity", "/images/services/intercity.webp"),
  mission: sharedFile("service-vehicles", "/images/services/vehicles.webp"),
} as const;

export function getCatalogImage(slug: string): LocationImageRecord | undefined {
  return locationImagesBySlug.get(slug);
}

function defaultAlt(name: string): string {
  return `${name} şehir görünümü`;
}

function fromRecord(record: LocationImageRecord, alt: string, source: MediaSource): LocationMedia {
  return { src: record.file, alt, source, record };
}

export function getLocationMedia(
  location: Pick<Location, "slug" | "name" | "region" | "parentSlug" | "heroImage" | "imageAlt" | "type">,
): LocationMedia {
  if (location.heroImage) {
    return {
      src: location.heroImage,
      alt: location.imageAlt?.trim() || defaultAlt(location.name),
      source: location.type === "district" ? "district" : "city",
    };
  }

  const own = locationImagesBySlug.get(location.slug);
  if (own?.verifiedLocation) {
    return fromRecord(
      own,
      location.imageAlt?.trim() || defaultAlt(location.name),
      own.kind === "district" ? "district" : "city",
    );
  }

  const parentSlug = location.parentSlug;
  if (parentSlug) {
    const parent = locationImagesBySlug.get(parentSlug);
    if (parent?.verifiedLocation) {
      return fromRecord(
        parent,
        location.imageAlt?.trim() || `${location.name} hattı için ${parent.name} şehir görünümü`,
        "city",
      );
    }
  }

  const region = regionImagesBySlug.get(REGION_FILE_SLUG[location.region]);
  if (region) {
    return {
      src: region.file,
      alt: location.imageAlt?.trim() || `${location.name} nakliyat güzergahı`,
      source: "region",
      record: region,
    };
  }

  return {
    src: FALLBACK_IMAGE,
    alt: location.imageAlt?.trim() || "Şehirler arası ticari yük nakliyesi",
    source: "fallback",
  };
}

export function getRouteHeroMedia(from: Location, to: Location): LocationMedia {
  const media = getLocationMedia(to);
  return {
    ...media,
    alt: `${from.name} ${to.name} ticari nakliyat için ${to.name} şehir görünümü`,
  };
}

export function getRouteOriginMedia(from: Location): LocationMedia {
  return getLocationMedia(from);
}

export function applyImageMeta<T extends { slug: string }>(
  item: T,
): T & {
  heroImage?: string;
  imageAlt?: string;
  imageSource?: string;
  imageLicense?: string;
  imageAttribution?: string;
} {
  const record = locationImagesBySlug.get(item.slug);
  if (!record) return item;
  return {
    ...item,
    heroImage: record.file,
    imageAlt: `${record.name} şehir görünümü`,
    imageSource: record.originalSource,
    imageLicense: record.license,
    imageAttribution: record.photographer,
  };
}
