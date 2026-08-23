import { routeDistanceKm } from "@/lib/distance";
import type { Location } from "@/lib/locations";
import type { RouteRecord } from "@/lib/routes";

export type SearchIntent = {
  primaryKeyword: string;
  secondaryKeywords: string[];
  commercialKeywords: string[];
  questionKeywords: string[];
};

function kw(from: Location, to: Location, tail: string): string {
  return `${from.name} ${to.name} ${tail}`.toLocaleLowerCase("tr");
}

function kmBand(km: number): "short" | "medium" | "long" {
  if (km < 200) return "short";
  if (km < 700) return "medium";
  return "long";
}

export function parsiyelFocus(remote: Location, km: number): boolean {
  const haul = kmBand(km);
  if (remote.economy.includes("madencilik") && haul === "long") return false;
  if (remote.economy.includes("enerji") && haul === "long") return false;
  return true;
}

export function buildSearchIntent(route: RouteRecord): SearchIntent {
  const from = route.from;
  const to = route.to;
  const km = routeDistanceKm(from, to);
  const haul = kmBand(km);
  const pair = `${from.name} ${to.name}`;

  const secondary = [
    kw(from, to, "evden eve nakliyat"),
    kw(from, to, "şehirler arası evden eve nakliyat"),
    kw(from, to, "eşya taşıma"),
    kw(from, to, "parça eşya taşıma"),
    kw(from, to, "nakliye"),
  ];
  secondary.push(kw(from, to, "parça eşya"), kw(from, to, "öğrenci eşyası"));
  if (haul !== "short") secondary.push(kw(from, to, "kamyon"), kw(from, to, "kamyonet"));

  const questions = [
    `${pair} nakliyat ne kadar?`,
    `${pair} evden eve nakliye kaç saat sürer?`,
    "Hangi araç uygundur?",
    "Parça eşya taşınır mı?",
    "Dönüş seferi nasıl bulunur?",
  ];

  return {
    primaryKeyword: kw(from, to, "nakliyat"),
    secondaryKeywords: [...new Set(secondary)],
    commercialKeywords: [
      kw(from, to, "nakliyat fiyatları"),
      kw(from, to, "evden eve fiyat"),
      kw(from, to, "eşya taşıma fiyatı"),
    ],
    questionKeywords: questions,
  };
}
