import { hasWhatsapp, whatsappDigits } from "@/lib/company";
import { appendUtm, type UtmParams } from "@/lib/utm";

export function whatsappUrl(message: string, utm?: UtmParams): string {
  if (!hasWhatsapp()) return "";
  const text = encodeURIComponent(message);
  const base = `https://wa.me/${whatsappDigits()}?text=${text}`;
  return utm ? appendUtm(base, utm) : base;
}

export function routeWhatsappMessage(fromName: string, toName: string): string {
  return `Merhaba, ${fromName} → ${toName} ticari yük nakliyesi için teklif almak istiyorum.`;
}

export function generalWhatsappMessage(): string {
  return "Merhaba, işletme yükümüz için nakliye teklifi almak istiyorum.";
}

export function quoteWhatsappMessage(input: {
  name: string;
  fromName: string;
  toName: string;
  cargoType?: string;
  weight?: string;
  quantity?: string;
  vehiclePreference?: string;
  loadingMethod?: string;
  companyName?: string;
  date?: string;
  notes?: string;
}): string {
  const lines = [
    `Merhaba, ${input.fromName} → ${input.toName} ticari yük nakliyesi için teklif almak istiyorum.`,
    input.companyName ? `Firma: ${input.companyName}` : "",
    input.name ? `Ad: ${input.name}` : "",
    input.cargoType ? `Yük türü: ${input.cargoType}` : "",
    input.weight ? `Ağırlık: ${input.weight}` : "",
    input.quantity ? `Miktar: ${input.quantity}` : "",
    input.vehiclePreference ? `Araç: ${input.vehiclePreference}` : "",
    input.loadingMethod ? `Yükleme: ${input.loadingMethod}` : "",
    input.date ? `Yükleme tarihi: ${input.date}` : "",
    input.notes ? `Not: ${input.notes}` : "",
  ];
  return lines.filter(Boolean).join("\n");
}
