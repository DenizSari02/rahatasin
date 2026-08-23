export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
};

const UTM_KEYS: Array<keyof UtmParams> = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

function isSafeUtmTarget(url: string): boolean {
  if (url.startsWith("/") && !url.startsWith("//") && !url.includes("://")) return true;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return host === "wa.me" || host === "api.whatsapp.com" || host.endsWith(".whatsapp.com");
  } catch {
    return false;
  }
}

export function pickUtm(input: URLSearchParams | Record<string, string | undefined>): UtmParams {
  const params =
    input instanceof URLSearchParams
      ? Object.fromEntries(input.entries())
      : input;
  const result: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = params[key]?.trim();
    if (value) result[key] = value;
  }
  return result;
}

export function utmFromLocation(): UtmParams {
  if (typeof window === "undefined") return {};
  return pickUtm(new URLSearchParams(window.location.search));
}

export function appendUtm(url: string, utm: UtmParams): string {
  if (!isSafeUtmTarget(url)) return url;
  const entries = Object.entries(utm).filter(([, value]) => Boolean(value));
  if (entries.length === 0) return url;

  try {
    const parsed = new URL(url, "https://placeholder.local");
    for (const [key, value] of entries) {
      if (value) parsed.searchParams.set(key, value);
    }
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return parsed.toString();
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return url;
  }
}

export function utmToRecord(utm: UtmParams): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(utm)) {
    if (value) result[key] = value;
  }
  return result;
}
