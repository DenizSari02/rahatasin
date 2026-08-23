"use client";

import { analyticsIds } from "@/lib/analytics";
import Script from "next/script";

export function GoogleTags() {
  const { gaId, adsId } = analyticsIds();
  const primaryId = gaId || adsId;
  if (!primaryId) return null;

  const configs = [gaId, adsId].filter((id, index, arr) => id && arr.indexOf(id) === index);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${primaryId}`} strategy="afterInteractive" />
      <Script id="google-tags" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          ${configs.map((id) => `gtag('config', '${id}');`).join("\n")}
        `}
      </Script>
    </>
  );
}
