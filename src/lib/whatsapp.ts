import { hasWhatsapp, whatsappDigits } from "@/lib/company";
import { appendUtm, type UtmParams } from "@/lib/utm";

export function whatsappUrl(message: string, utm?: UtmParams): string {
  if (!hasWhatsapp()) return "";
  const text = encodeURIComponent(message);
  const base = `https://wa.me/${whatsappDigits()}?text=${text}`;
  return utm ? appendUtm(base, utm) : base;
}

export function routeWhatsappMessage(fromName: string, toName: string): string {
  return `Merhaba, ${fromName} → ${toName} evden eve nakliyat için size özel fiyat teklifi almak istiyorum.`;
}

export function generalWhatsappMessage(): string {
  return "Merhaba, evden eve nakliyat için ücretsiz fiyat teklifi almak istiyorum.";
}

export function quoteWhatsappMessage(input: {
  name: string;
  fromName: string;
  toName: string;
  moveType?: string;
  homeType?: string;
  date?: string;
}): string {
  const lines = [
    `Merhaba, ${input.fromName} → ${input.toName} evden eve nakliyat için fiyat almak istiyorum.`,
    input.name ? `Ad: ${input.name}` : "",
    input.moveType ? `Taşınma: ${input.moveType}` : "",
    input.homeType ? `Ev tipi: ${input.homeType}` : "",
    input.date ? `Tarih: ${input.date}` : "",
  ];
  return lines.filter(Boolean).join("\n");
}
