export const priorityRoutes = [
  "izmir-istanbul-nakliyat",
  "istanbul-izmir-nakliyat",
  "izmir-bodrum-nakliyat",
  "bodrum-izmir-nakliyat",
  "izmir-ankara-nakliyat",
  "ankara-izmir-nakliyat",
  "istanbul-ankara-nakliyat",
  "ankara-istanbul-nakliyat",
  "istanbul-bursa-nakliyat",
  "bursa-istanbul-nakliyat",
  "istanbul-antalya-nakliyat",
  "antalya-istanbul-nakliyat",
  "gaziantep-istanbul-nakliyat",
  "izmir-fethiye-nakliyat",
  "istanbul-bodrum-nakliyat",
] as const;

export type PriorityRouteSlug = (typeof priorityRoutes)[number];

export const hubPrioritySlugs = [
  "izmir",
  "istanbul",
  "ankara",
  "bursa",
  "antalya",
  "kocaeli",
  "konya",
  "adana",
  "gaziantep",
  "mersin",
  "mugla",
  "manisa",
  "denizli",
  "balikesir",
  "kayseri",
] as const;

const prioritySet = new Set<string>(priorityRoutes);
const hubPrioritySet = new Set<string>(hubPrioritySlugs);

export function isPriorityRoute(slug: string): boolean {
  return prioritySet.has(slug);
}

export function isPriorityHub(locationSlug: string): boolean {
  return hubPrioritySet.has(locationSlug);
}

export function priorityRank(slug: string): number {
  const index = (priorityRoutes as readonly string[]).indexOf(slug);
  return index === -1 ? 99 : index;
}
