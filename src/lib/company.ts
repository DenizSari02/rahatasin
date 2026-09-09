import { publicEnv } from "@/lib/env";

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function isFakePhone(value: string): boolean {
  const digits = digitsOnly(value);
  if (digits.length < 10) return true;
  if (/^0+$/.test(digits)) return true;
  if (/000{3,}/.test(digits)) return true;
  return false;
}

function isFakeWhatsapp(value: string): boolean {
  return isFakePhone(value);
}

function isFakeEmail(value: string): boolean {
  return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const DEFAULT_SITE_URL = "https://rahatasin.com.tr";
const DEFAULT_PHONE = "0533 021 63 47";
const DEFAULT_WHATSAPP = "05330216347";

function normalizeSiteUrl(value: string): string {
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return DEFAULT_SITE_URL;
    return `${parsed.protocol}//${parsed.host}`.replace(/\/$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const company = {
  companyName: "RahaTaşı",
  legalName: "RahaTaşı",
  phone: publicEnv.phone || DEFAULT_PHONE,
  whatsapp: publicEnv.whatsapp || DEFAULT_WHATSAPP,
  email: publicEnv.email,
  url: normalizeSiteUrl(publicEnv.siteUrl || DEFAULT_SITE_URL),
  city: "İzmir",
  address: publicEnv.address,
  workingHours: publicEnv.workingHours,
  region: "Ege",
} as const;

export const platformCopy = {
  role: "RahaTaşı, ticari yük sahiplerinin nakliye taleplerini iletebildiği dijital platformdur.",
  legalRole:
    "RahaTaşı, ticari yük taleplerinin iletilmesini ve ilgili hizmet sağlayıcılarla iletişim kurulmasını kolaylaştıran dijital bir platformdur. Taşıma hizmetine ilişkin ticari ve operasyonel koşullar, taşıma işlemini üstlenen hizmet sağlayıcı ile kullanıcı arasında belirlenir.",
  shortRole: "Ticari yük nakliye platformu",
  formSuccess: "Talebiniz alındı. Nakliye detayları için sizinle iletişime geçilecektir.",
} as const;

export const siteConfig = {
  name: company.companyName,
  url: company.url,
  locale: "tr_TR",
  defaultTitle: "Nakliyat | Ticari Yük Talep Platformu | RahaTaşı",
  defaultDescription:
    "Şehir içi ve şehirler arası ticari yükleriniz için yük ve rota bilgilerinizi paylaşın, nakliye teklifi alın.",
} as const;

export function hasPhone(): boolean {
  return company.phone.length > 0 && !isFakePhone(company.phone);
}

export function hasWhatsapp(): boolean {
  return company.whatsapp.length > 0 && !isFakeWhatsapp(company.whatsapp);
}

export function hasEmail(): boolean {
  return company.email.length > 0 && !isFakeEmail(company.email);
}

export function hasAddress(): boolean {
  return company.address.length > 8;
}

export function hasWorkingHours(): boolean {
  return company.workingHours.length > 0;
}

export function phoneHref(): string {
  const digits = digitsOnly(company.phone);
  if (!digits) return "";
  const withCountry = digits.startsWith("90") ? digits : digits.startsWith("0") ? `90${digits.slice(1)}` : `90${digits}`;
  return `tel:+${withCountry}`;
}

export function whatsappDigits(): string {
  const digits = digitsOnly(company.whatsapp);
  if (!digits) return "";
  if (digits.startsWith("90")) return digits;
  if (digits.startsWith("0")) return `90${digits.slice(1)}`;
  if (digits.length === 10) return `90${digits}`;
  return digits;
}

export function mailtoHref(): string {
  return hasEmail() ? `mailto:${company.email}` : "";
}
