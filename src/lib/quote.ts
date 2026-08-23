import { elevatorOptions, floorOptions, homeTypes, moveTypes, needOptions } from "@/lib/constants";
import { getPlace, placeLabel } from "@/lib/places";
import { parseRouteSlug } from "@/lib/route-slug";

export { elevatorOptions, floorOptions, homeTypes, moveTypes, needOptions };
export type { LocationOption } from "@/lib/constants";
export { locationSelectOptions } from "@/lib/places";

export type QuoteInput = {
  name: string;
  phone: string;
  from: string;
  to: string;
  moveType: string;
  homeType: string;
  originFloor: string;
  destFloor: string;
  buildingElevator: string;
  facadeLiftNeeded: string;
  packingNeeded: string;
  specialItems: string;
  date: string;
  notes: string;
  routeSlug: string;
  originProvince: string;
  originDistrict: string;
  destinationProvince: string;
  destinationDistrict: string;
  startedAt: number;
  utm: Record<string, string>;
  turnstileToken: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteInput | "form", string>>;

const ALLOWED_KEYS = new Set([
  "name",
  "phone",
  "from",
  "to",
  "moveType",
  "homeType",
  "originFloor",
  "destFloor",
  "buildingElevator",
  "facadeLiftNeeded",
  "packingNeeded",
  "specialItems",
  "date",
  "notes",
  "routeSlug",
  "originProvince",
  "originDistrict",
  "destinationProvince",
  "destinationDistrict",
  "startedAt",
  "utm",
  "website",
  "turnstileToken",
]);

function isNonEmpty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function stripTags(value: string): string {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

function inList<T extends readonly string[]>(list: T, value: string): value is T[number] {
  return (list as readonly string[]).includes(value);
}

export function normalizePhone(phone: string): string {
  return phone.replace(/[\s()-]/g, "");
}

export function isValidTrPhone(phone: string): boolean {
  const normalized = normalizePhone(phone);
  return /^(\+90|0)?5\d{9}$/.test(normalized);
}

export function maskPhone(phone: string): string {
  const digits = normalizePhone(phone).replace(/\D/g, "");
  if (digits.length < 4) return "***";
  return `${digits.slice(0, 2)}***${digits.slice(-2)}`;
}

function readUtm(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object") return {};
  const result: Record<string, string> = {};
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    if (!key.startsWith("utm_")) continue;
    if (typeof item === "string" && item.trim() && item.length < 80) {
      result[key] = item.trim();
    }
  }
  return result;
}

export function isHoneypotTriggered(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const website = (body as Record<string, unknown>).website;
  return typeof website === "string" && website.trim().length > 0;
}

export function validateQuote(body: unknown):
  | { ok: true; data: QuoteInput }
  | { ok: false; errors: QuoteErrors } {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, errors: { form: "Geçersiz istek." } };
  }

  const input = body as Record<string, unknown>;
  const extra = Object.keys(input).filter((key) => !ALLOWED_KEYS.has(key));
  if (extra.length > 0) {
    return { ok: false, errors: { form: "Beklenmeyen alanlar gönderildi." } };
  }

  const errors: QuoteErrors = {};

  const name = isNonEmpty(input.name) ? stripTags(input.name) : "";
  const phone = isNonEmpty(input.phone) ? input.phone.trim() : "";
  const from = isNonEmpty(input.from) ? input.from.trim().toLowerCase() : "";
  const to = isNonEmpty(input.to) ? input.to.trim().toLowerCase() : "";
  const moveType = isNonEmpty(input.moveType) ? stripTags(input.moveType) : "";
  const homeType = isNonEmpty(input.homeType) ? stripTags(input.homeType) : "";
  const originFloor = isNonEmpty(input.originFloor) ? stripTags(input.originFloor) : "";
  const destFloor = isNonEmpty(input.destFloor) ? stripTags(input.destFloor) : "";
  const buildingElevator = isNonEmpty(input.buildingElevator) ? stripTags(input.buildingElevator) : "";
  const facadeLiftNeeded = isNonEmpty(input.facadeLiftNeeded) ? stripTags(input.facadeLiftNeeded) : "";
  const packingNeeded = isNonEmpty(input.packingNeeded) ? stripTags(input.packingNeeded) : "";
  const specialItems = isNonEmpty(input.specialItems) ? stripTags(input.specialItems) : "";
  const date = isNonEmpty(input.date) ? input.date.trim() : "";
  const notes = isNonEmpty(input.notes) ? stripTags(input.notes) : "";
  const routeSlug = isNonEmpty(input.routeSlug) ? input.routeSlug.trim().toLowerCase() : "";
  const startedAt = typeof input.startedAt === "number" ? input.startedAt : Number(input.startedAt);
  const turnstileToken = isNonEmpty(input.turnstileToken) ? input.turnstileToken.trim() : "";

  if (name.length < 3 || name.length > 80) errors.name = "Ad soyad 3-80 karakter olmalı.";
  if (!isValidTrPhone(phone) || phone.length > 20) errors.phone = "Geçerli bir cep telefonu girin.";
  const fromPlace = from ? getPlace(from) : undefined;
  const toPlace = to ? getPlace(to) : undefined;
  if (from.length > 80 || !fromPlace) errors.from = "Geçerli bir çıkış noktası seçin.";
  if (to.length > 80 || !toPlace) errors.to = "Geçerli bir varış noktası seçin.";
  if (!inList(moveTypes, moveType)) errors.moveType = "Taşınma türünü seçin.";
  if (moveType === "Evden eve nakliyat") {
    if (!inList(homeTypes, homeType)) errors.homeType = "Ev tipini seçin.";
  } else if (homeType && !inList(homeTypes, homeType)) {
    errors.homeType = "Geçerli bir ev tipi seçin.";
  }
  if (!inList(floorOptions, originFloor)) errors.originFloor = "Çıkış katını seçin.";
  if (!inList(floorOptions, destFloor)) errors.destFloor = "Varış katını seçin.";
  if (!inList(elevatorOptions, buildingElevator)) errors.buildingElevator = "Bina asansörü bilgisini seçin.";
  if (!inList(needOptions, facadeLiftNeeded)) errors.facadeLiftNeeded = "Dış cephe asansör ihtiyacını seçin.";
  if (!inList(needOptions, packingNeeded)) errors.packingNeeded = "Paketleme ihtiyacını seçin.";
  if (specialItems.length > 500) errors.specialItems = "Özel eşyalar en fazla 500 karakter olabilir.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = "Taşınma tarihi seçin.";
  if (notes.length > 2000) errors.notes = "Açıklama en fazla 2000 karakter olabilir.";
  if (routeSlug && (!parseRouteSlug(routeSlug) || routeSlug.length > 80)) errors.routeSlug = "Geçersiz rota.";
  if (!Number.isFinite(startedAt)) errors.form = "Form yeniden yüklenip tekrar gönderilmeli.";
  if (turnstileToken.length > 2048) errors.form = "Doğrulama başarısız.";

  if (Object.keys(errors).length > 0 || !fromPlace || !toPlace) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      phone,
      from: fromPlace.id,
      to: toPlace.id,
      moveType,
      homeType,
      originFloor,
      destFloor,
      buildingElevator,
      facadeLiftNeeded,
      packingNeeded,
      specialItems,
      date,
      notes,
      routeSlug,
      originProvince: fromPlace.provinceName,
      originDistrict: fromPlace.kind === "district" ? fromPlace.name : "",
      destinationProvince: toPlace.provinceName,
      destinationDistrict: toPlace.kind === "district" ? toPlace.name : "",
      startedAt,
      utm: readUtm(input.utm),
      turnstileToken,
    },
  };
}

export function quotePlaceLabel(id: string): string {
  const place = getPlace(id);
  return place ? placeLabel(place) : id;
}
