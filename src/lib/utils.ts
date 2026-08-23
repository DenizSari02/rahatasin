export function formatKm(km: number): string {
  return `${new Intl.NumberFormat("tr-TR").format(km)} km`;
}

export function formatHoursRange(km: number): string {
  if (km <= 0) return "Şehir içi";
  if (km < 80) return "2-4 saat";
  const min = Math.max(3, Math.round(km / 75));
  const max = Math.max(min + 1, Math.round(km / 55));
  return `${min}-${max} saat`;
}

export function slugifyTr(value: string): string {
  return value
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function variantIndex(seed: string, modulo: number): number {
  let hash = 0;
  for (const char of seed) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  return modulo === 0 ? 0 : hash % modulo;
}

export function joinTr(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} ve ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} ve ${items[items.length - 1]}`;
}

function lastVowel(name: string): string {
  const chars = [...name.toLocaleLowerCase("tr")];
  for (let i = chars.length - 1; i >= 0; i -= 1) {
    if ("aeıioöuü".includes(chars[i])) return chars[i];
  }
  return "e";
}

export function den(name: string): string {
  return "aıou".includes(lastVowel(name)) ? `${name}’dan` : `${name}’den`;
}

export function aTo(name: string): string {
  return "aıou".includes(lastVowel(name)) ? `${name}’a` : `${name}’e`;
}
