import { routeDistanceKm } from "@/lib/distance";
import { isLegacyIzmirPair, type Location } from "@/lib/locations";
import { getLocationMedia, getRouteHeroMedia } from "@/lib/media";

export const QUALITY_THRESHOLD = 70;

const STOPWORDS = new Set([
  "ve",
  "ile",
  "icin",
  "için",
  "bir",
  "bu",
  "da",
  "de",
  "en",
  "veya",
  "gibi",
  "olan",
  "olarak",
  "sonra",
  "kadar",
  "daha",
  "cok",
  "çok",
]);

export function uniqueTokenCount(text: string): number {
  const tokens = text
    .toLocaleLowerCase("tr")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 2 && !STOPWORDS.has(item));
  return new Set(tokens).size;
}

export function tokenizeForSimilarity(text: string): Set<string> {
  const tokens = text
    .toLocaleLowerCase("tr")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 2 && !STOPWORDS.has(item));
  return new Set(tokens);
}

export function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 1;
  let inter = 0;
  for (const token of a) {
    if (b.has(token)) inter += 1;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

export type RouteQuality = {
  score: number;
  indexable: boolean;
  reasons: string[];
};

export const MAJOR_SLUGS = new Set([
  "istanbul",
  "ankara",
  "izmir",
  "bursa",
  "antalya",
  "adana",
  "konya",
  "gaziantep",
  "kocaeli",
  "mersin",
  "kayseri",
  "diyarbakir",
  "samsun",
  "tekirdag",
  "denizli",
  "mugla",
  "manisa",
  "aydin",
  "balikesir",
  "eskisehir",
  "hatay",
  "sanliurfa",
  "van",
  "trabzon",
  "malatya",
  "sakarya",
  "edirne",
  "canakkale",
  "kutahya",
  "afyonkarahisar",
  "usak",
]);

function otherEnd(from: Location, to: Location): Location {
  return from.slug === "izmir" ? to : from;
}

function contentBits(location: Location): number {
  let score = 0;
  const descLen = location.description.trim().length;
  if (descLen >= 140) score += 10;
  else if (descLen >= 90) score += 5;

  if (location.popularDistricts.length >= 4) score += 9;
  else if (location.popularDistricts.length >= 3) score += 5;
  else score += 2;

  if (location.economy.length >= 3) score += 6;
  else if (location.economy.length >= 2) score += 4;
  else score += 1;

  if (location.cargoTypes.length >= 3) score += 5;
  else if (location.cargoTypes.length >= 2) score += 3;

  if (location.arrivalNotes.trim().length >= 70) score += 5;
  else if (location.arrivalNotes.trim().length >= 40) score += 3;

  return score;
}

function scoreIzmirLegacyPair(
  from: Location,
  to: Location,
  options: { isPopular?: boolean } = {},
): RouteQuality {
  const reasons: string[] = [];
  let score = 0;

  const valid =
    from.routeEndpoint &&
    to.routeEndpoint &&
    from.slug !== to.slug &&
    (from.slug === "izmir" || to.slug === "izmir");

  if (!valid) {
    return { score: 0, indexable: false, reasons: ["geçersiz origin/destination"] };
  }
  score += 10;

  const remote = otherEnd(from, to);
  const descLen = remote.description.trim().length;
  if (descLen >= 140) score += 20;
  else if (descLen >= 90) score += 10;
  else reasons.push("hedef açıklaması kısa");

  if (remote.popularDistricts.length >= 4) score += 18;
  else if (remote.popularDistricts.length >= 3) score += 10;
  else {
    score += 4;
    reasons.push("ilçe verisi sınırlı");
  }

  if (remote.economy.length >= 3) score += 12;
  else if (remote.economy.length >= 2) score += 8;
  else score += 3;

  if (remote.cargoTypes.length >= 3) score += 10;
  else if (remote.cargoTypes.length >= 2) score += 6;
  else reasons.push("yük tipi çeşitliliği düşük");

  if (remote.arrivalNotes.trim().length >= 70) score += 10;
  else if (remote.arrivalNotes.trim().length >= 40) score += 5;

  const contentSignal =
    descLen +
    remote.arrivalNotes.length +
    remote.popularDistricts.join(" ").length +
    remote.highway.length;
  if (contentSignal >= 280) score += 12;
  else if (contentSignal >= 180) score += 6;
  else reasons.push("sayfa içerik sinyali zayıf");

  if (MAJOR_SLUGS.has(remote.slug)) score += 22;
  if (remote.type === "district") score += 16;
  if (options.isPopular) score += 14;

  const km = remote.distanceFromIzmirKm;
  if (km > 0 && km < 700) score += 8;
  else if (km >= 700) score += 3;

  const uniqueTokens = uniqueTokenCount(
    [remote.description, remote.arrivalNotes, remote.highway, remote.popularDistricts.join(" "), remote.cargoTypes.join(" ")].join(
      " ",
    ),
  );
  if (uniqueTokens < 16) {
    score -= 12;
    reasons.push("özgün lokasyon sinyali zayıf");
  } else if (uniqueTokens < 22) {
    score -= 4;
    reasons.push("lokasyon metni sınırlı çeşitlilikte");
  }

  const hero = getLocationMedia(remote);
  if (hero.source === "fallback") {
    score -= 8;
    reasons.push("konum görseli fallback");
  } else if (hero.source === "region") {
    score -= 3;
    reasons.push("konum görseli bölge stand-in");
  }

  if (!from.indexable || !to.indexable) {
    reasons.push("lokasyon indexable değil");
    return { score, indexable: false, reasons };
  }

  const indexable = score >= QUALITY_THRESHOLD;
  if (!indexable) reasons.push(`eşik altı (${score}/${QUALITY_THRESHOLD})`);

  return { score, indexable, reasons };
}

function scoreGenericPair(
  from: Location,
  to: Location,
  options: { isPopular?: boolean } = {},
): RouteQuality {
  const reasons: string[] = [];
  let score = 0;

  if (!from.routeEndpoint || !to.routeEndpoint || from.slug === to.slug) {
    return { score: 0, indexable: false, reasons: ["geçersiz origin/destination"] };
  }
  score += 10;
  score += Math.round((contentBits(from) + contentBits(to)) / 2);

  const destDesc = to.description.trim().length;
  const originDesc = from.description.trim().length;
  if (destDesc >= 140 && originDesc >= 90) score += 12;
  else if (destDesc >= 90) score += 6;
  else reasons.push("lokasyon açıklaması kısa");

  if (MAJOR_SLUGS.has(from.slug) && MAJOR_SLUGS.has(to.slug)) score += 22;
  else if (MAJOR_SLUGS.has(from.slug) || MAJOR_SLUGS.has(to.slug)) score += 12;

  if (from.type === "district" || to.type === "district") score += 8;
  if (from.type === "district" && to.type === "district") {
    score -= 18;
    reasons.push("ilçe-ilçe varsayılan noindex");
  }
  if (options.isPopular) score += 10;

  const km = routeDistanceKm(from, to);
  if (km >= 80 && km < 800) score += 8;
  else if (km >= 40) score += 4;

  const uniqueTokens = uniqueTokenCount(
    [
      from.description,
      to.description,
      from.arrivalNotes,
      to.arrivalNotes,
      from.popularDistricts.join(" "),
      to.popularDistricts.join(" "),
      from.cargoTypes.join(" "),
      to.cargoTypes.join(" "),
    ].join(" "),
  );
  if (uniqueTokens < 28) {
    score -= 10;
    reasons.push("özgün lokasyon sinyali zayıf");
  } else if (uniqueTokens < 36) {
    score -= 3;
  }

  const hero = getRouteHeroMedia(from, to);
  if (hero.source === "fallback") {
    score -= 10;
    reasons.push("varış görseli fallback");
  } else if (hero.source === "region") {
    score -= 4;
    reasons.push("varış görseli bölge stand-in");
  }

  if (!from.indexable || !to.indexable) {
    reasons.push("lokasyon indexable değil");
    return { score, indexable: false, reasons };
  }

  const indexable = score >= QUALITY_THRESHOLD && !(from.type === "district" && to.type === "district");
  if (!indexable) reasons.push(`eşik altı veya ilçe-ilçe (${score}/${QUALITY_THRESHOLD})`);
  return { score, indexable, reasons };
}

export function scoreRoutePair(
  from: Location,
  to: Location,
  options: { isPopular?: boolean } = {},
): RouteQuality {
  if (isLegacyIzmirPair(from, to)) {
    return scoreIzmirLegacyPair(from, to, options);
  }
  return scoreGenericPair(from, to, options);
}
