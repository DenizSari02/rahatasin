import { getPlace, placeLabel } from "@/lib/places";
import { maskPhone, type QuoteInput } from "@/lib/quote";
import { quoteSecurityConfig, serverEnv } from "@/lib/server-env";

export function isTooFast(startedAt: number): boolean {
  const elapsed = Date.now() - startedAt;
  return (
    elapsed < quoteSecurityConfig.minSubmitMs ||
    elapsed > quoteSecurityConfig.maxSubmitMs ||
    startedAt > Date.now() + 5000
  );
}

function safeQuoteLog(data: QuoteInput, timestamp: string) {
  const from = getPlace(data.from);
  const to = getPlace(data.to);
  return {
    timestamp,
    name: data.name,
    phone: maskPhone(data.phone),
    from: data.from,
    to: data.to,
    fromName: from ? placeLabel(from) : data.from,
    toName: to ? placeLabel(to) : data.to,
    originProvince: data.originProvince,
    originDistrict: data.originDistrict,
    destinationProvince: data.destinationProvince,
    destinationDistrict: data.destinationDistrict,
    cargoType: data.moveType,
    homeType: data.homeType,
    originFloor: data.originFloor,
    destFloor: data.destFloor,
    buildingElevator: data.buildingElevator,
    facadeLiftNeeded: data.facadeLiftNeeded,
    packingNeeded: data.packingNeeded,
    specialItemsLength: data.specialItems.length,
    date: data.date,
    notesLength: data.notes.length,
    routeSlug: data.routeSlug || null,
    utm: data.utm,
  };
}

async function postWebhook(url: string, payload: unknown): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (error) {
    console.error("[quote] webhook failed", error instanceof Error ? error.message : "unknown");
  } finally {
    clearTimeout(timer);
  }
}

export function logQuoteEvent(event: string, extra: Record<string, string | number | boolean> = {}) {
  console.info("[quote-event]", JSON.stringify({ event, ...extra }));
}

export async function deliverQuote(data: QuoteInput): Promise<void> {
  const timestamp = new Date().toISOString();
  const safe = safeQuoteLog(data, timestamp);
  console.info("[quote]", JSON.stringify(safe));

  const webhookUrl = serverEnv.quoteWebhookUrl;
  const emailTo = serverEnv.quoteEmailTo;

  if (webhookUrl && /^https:\/\//.test(webhookUrl)) {
    await postWebhook(webhookUrl, {
      type: "quote",
      timestamp,
      emailTo: emailTo || undefined,
      data: {
        name: data.name,
        phone: data.phone,
        from: data.from,
        to: data.to,
        fromName: getPlace(data.from) ? placeLabel(getPlace(data.from)!) : data.from,
        toName: getPlace(data.to) ? placeLabel(getPlace(data.to)!) : data.to,
        originProvince: data.originProvince,
        originDistrict: data.originDistrict,
        destinationProvince: data.destinationProvince,
        destinationDistrict: data.destinationDistrict,
        moveType: data.moveType,
        homeType: data.homeType,
        originFloor: data.originFloor,
        destFloor: data.destFloor,
        buildingElevator: data.buildingElevator,
        facadeLiftNeeded: data.facadeLiftNeeded,
        packingNeeded: data.packingNeeded,
        specialItems: data.specialItems,
        date: data.date,
        notes: data.notes,
        routeSlug: data.routeSlug,
        utm: data.utm,
      },
    });
  } else if (emailTo) {
    console.info("[quote] QUOTE_EMAIL_TO set but SMTP provider is not configured; payload kept in logs only.");
  }
}
