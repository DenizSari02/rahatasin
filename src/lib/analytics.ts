import { isValidAdsId, isValidGaId, publicEnv } from "@/lib/env";

export type AnalyticsEvent =
  | "whatsapp_click"
  | "phone_click"
  | "quote_form_start"
  | "quote_form_submit"
  | "quote_success"
  | "quote_rate_limited"
  | "quote_challenge_failed"
  | "quote_invalid_payload"
  | "quote_delivery_failed"
  | "route_page_view";

export type AnalyticsParams = {
  origin?: string;
  destination?: string;
  routeSlug?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function analyticsIds() {
  const gaId = isValidGaId(publicEnv.gaId) ? publicEnv.gaId : "";
  const adsId = isValidAdsId(publicEnv.googleAdsId) ? publicEnv.googleAdsId : "";
  const conversionLabel = publicEnv.googleAdsConversionLabel.trim();
  return { gaId, adsId, conversionLabel };
}

export function trackEvent(event: AnalyticsEvent, params: AnalyticsParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const payload: Record<string, string> = {};
  if (params.origin) payload.origin = params.origin;
  if (params.destination) payload.destination = params.destination;
  if (params.routeSlug) payload.route_slug = params.routeSlug;
  window.gtag("event", event, payload);
}

export function trackAdsConversion() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const { adsId, conversionLabel } = analyticsIds();
  if (!adsId || !conversionLabel) return;
  window.gtag("event", "conversion", {
    send_to: `${adsId}/${conversionLabel}`,
  });
}
