"use client";

import Link from "next/link";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import { hasPhone, hasWhatsapp, phoneHref } from "@/lib/company";
import { generalWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export function MobileCtaBar() {
  const phone = hasPhone() ? phoneHref() : "";
  const whatsapp = hasWhatsapp() ? whatsappUrl(generalWhatsappMessage()) : "";
  const count = 1 + (phone ? 1 : 0) + (whatsapp ? 1 : 0);

  return (
    <div className="mobile-cta-bar fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white p-2.5 md:hidden">
      <div className={`grid gap-2 ${count === 3 ? "grid-cols-3" : count === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
        {phone ? (
          <TrackedCta
            href={phone}
            event="phone_click"
            className="rounded-lg bg-navy py-3 text-center text-xs font-bold uppercase tracking-wide text-white"
          >
            Ara
          </TrackedCta>
        ) : null}
        {whatsapp ? (
          <TrackedCta
            href={whatsapp}
            event="whatsapp_click"
            className="rounded-lg bg-[#128C7E] py-3 text-center text-xs font-bold uppercase tracking-wide text-white"
            external
          >
            WhatsApp
          </TrackedCta>
        ) : null}
        <Link
          href="/teklif"
          className="rounded-lg bg-accent py-3 text-center text-xs font-bold uppercase tracking-wide text-navy"
        >
          Teklif Al
        </Link>
      </div>
    </div>
  );
}
