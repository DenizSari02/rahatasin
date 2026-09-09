"use client";

import Link from "next/link";
import { useState } from "react";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import { mainNav } from "@/lib/nav";

type Props = {
  phoneHref?: string;
  phoneLabel?: string;
  whatsappHref?: string;
};

export function MobileNav({ phoneHref, phoneLabel, whatsappHref }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/30 text-white"
        aria-expanded={open}
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
      </button>
      <div className={`mobile-nav-panel absolute inset-x-0 top-full ${open ? "is-open" : ""}`}>
        <div className="mobile-nav-inner">
          <nav className="flex flex-col gap-3 border-t border-white/10 bg-navy px-4 py-4 text-sm font-medium text-white">
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/teklif" onClick={() => setOpen(false)}>
              Teklif Al
            </Link>
            {phoneHref ? (
              <TrackedCta href={phoneHref} event="phone_click" className="font-semibold">
                {phoneLabel ?? "Ara"}
              </TrackedCta>
            ) : null}
            {whatsappHref ? (
              <TrackedCta href={whatsappHref} event="whatsapp_click" external>
                WhatsApp
              </TrackedCta>
            ) : null}
          </nav>
        </div>
      </div>
    </div>
  );
}
