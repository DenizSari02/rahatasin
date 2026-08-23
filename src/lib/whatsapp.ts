import { hasWhatsapp, whatsappDigits } from "@/lib/company";
import { appendUtm, type UtmParams } from "@/lib/utm";

export function whatsappUrl(message: string, utm?: UtmParams): string {
  if (!hasWhatsapp()) return "";
  const text = encodeURIComponent(message);
  const base = `https://wa.me/${whatsappDigits()}?text=${text}`;
  return utm ? appendUtm(base, utm) : base;
}

export function routeWhatsappMessage(fromName: string, toName: string): string {
  return `Merhaba, ${fromName} → ${toName} nakliyat için fiyat almak istiyorum.`;
}

export function generalWhatsappMessage(): string {
  return "Merhaba, nakliyat için ücretsiz fiyat teklifi almak istiyorum.";
}

export function quoteWhatsappMessage(input: {
  name: string;
  fromName: string;
  toName: string;
  moveType?: string;
  homeType?: string;
  originFloor?: string;
  destFloor?: string;
  date?: string;
  specialItems?: string;
  notes?: string;
}): string {
  const lines = [
    `Merhaba, ${input.fromName} → ${input.toName} nakliyat için fiyat almak istiyorum.`,
    input.name ? `Ad: ${input.name}` : "",
    input.moveType ? `Taşınma: ${input.moveType}` : "",
    input.homeType ? `Ev tipi: ${input.homeType}` : "",
    input.originFloor ? `Çıkış katı: ${input.originFloor}` : "",
    input.destFloor ? `Varış katı: ${input.destFloor}` : "",
    input.date ? `Tarih: ${input.date}` : "",
    input.specialItems ? `Özel eşya: ${input.specialItems}` : "",
    input.notes ? `Not: ${input.notes}` : "",
  ];
  return lines.filter(Boolean).join("\n");
}
