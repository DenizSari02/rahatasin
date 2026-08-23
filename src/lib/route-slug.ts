export function buildRouteSlug(fromSlug: string, toSlug: string): string {
  return `${fromSlug}-${toSlug}-nakliyat`;
}

export function parseRouteSlug(slug: string): { fromSlug: string; toSlug: string } | null {
  const match = slug.match(/^([a-z0-9]+)-([a-z0-9]+)-nakliyat$/);
  if (!match) return null;
  return { fromSlug: match[1], toSlug: match[2] };
}

export function buildHubSlug(locationSlug: string): string {
  return `${locationSlug}-nakliyat`;
}

export function parseHubSlug(slug: string): string | null {
  if (parseRouteSlug(slug)) return null;
  const match = slug.match(/^([a-z0-9]+)-nakliyat$/);
  return match?.[1] ?? null;
}

export function isInternalPath(path: string): boolean {
  return path.startsWith("/") && !path.startsWith("//") && !path.includes("://");
}
