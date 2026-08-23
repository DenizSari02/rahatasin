export type CampaignConfig = {
  enabled: boolean;
  title: string;
  description: string;
  badge: string;
  ctaText: string;
  ctaHref: string;
  startDate?: string;
  endDate?: string;
  applicableRoutes?: string[];
};

/**
 * Gerçek bir kampanya yoksa `enabled` kapalı kalsın.
 * Sahte indirim, kıtlık veya “son X araç” mesajı yazmayın.
 */
export const campaignConfig: CampaignConfig = {
  enabled: false,
  title: "İzmir → İstanbul hattında dönüş araçları",
  description: "İzmir → İstanbul hattında uygun dönüş araçları için fiyat sorun.",
  badge: "ROTA FIRSATI",
  ctaText: "Fırsat Fiyatını Sor",
  ctaHref: "/izmir-istanbul-nakliyat#teklif-kart",
  startDate: undefined,
  endDate: undefined,
  applicableRoutes: ["izmir-istanbul-nakliyat", "istanbul-izmir-nakliyat"],
};

function inDateWindow(now: Date, start?: string, end?: string): boolean {
  if (start && now < new Date(start)) return false;
  if (end && now > new Date(end)) return false;
  return true;
}

export function getActiveCampaign(routeSlug?: string | "home"): CampaignConfig | null {
  const campaign = campaignConfig;
  if (!campaign.enabled) return null;
  if (!campaign.title.trim() || !campaign.description.trim()) return null;
  if (!inDateWindow(new Date(), campaign.startDate, campaign.endDate)) return null;

  const routes = campaign.applicableRoutes?.filter(Boolean) ?? [];
  if (routes.length === 0) return campaign;

  if (!routeSlug) return null;
  if (routeSlug === "home") return routes.includes("home") ? campaign : null;
  return routes.includes(routeSlug) ? campaign : null;
}
