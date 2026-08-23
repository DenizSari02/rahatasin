import type { Metadata } from "next";

function readPublic(value: string | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

export const publicEnv = {
  siteUrl: readPublic(process.env.NEXT_PUBLIC_SITE_URL),
  phone: readPublic(process.env.NEXT_PUBLIC_PHONE),
  whatsapp: readPublic(process.env.NEXT_PUBLIC_WHATSAPP),
  email: readPublic(process.env.NEXT_PUBLIC_EMAIL),
  address: readPublic(process.env.NEXT_PUBLIC_ADDRESS),
  workingHours: readPublic(process.env.NEXT_PUBLIC_WORKING_HOURS),
  gaId: readPublic(process.env.NEXT_PUBLIC_GA_ID),
  googleAdsId: readPublic(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID),
  googleAdsConversionLabel: readPublic(process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL),
  googleSiteVerification: readPublic(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  turnstileSiteKey: readPublic(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
};

export function isValidGaId(value: string): boolean {
  return /^G-[A-Z0-9]+$/i.test(value);
}

export function isValidAdsId(value: string): boolean {
  return /^AW-[0-9]+$/.test(value);
}

export function verificationMetadata(): Pick<Metadata, "verification"> {
  if (!publicEnv.googleSiteVerification) return {};
  return {
    verification: {
      google: publicEnv.googleSiteVerification,
    },
  };
}
