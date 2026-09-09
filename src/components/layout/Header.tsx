import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { MobileNav } from "@/components/layout/MobileNav";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import { ButtonLink } from "@/components/ui/Section";
import { company, hasPhone, hasWhatsapp, phoneHref } from "@/lib/company";
import { mainNav } from "@/lib/nav";
import { generalWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export function Header() {
  const phone = hasPhone() ? phoneHref() : "";
  const whatsapp = hasWhatsapp() ? whatsappUrl(generalWhatsappMessage()) : "";

  return (
    <header className="site-header sticky top-0 z-50 min-h-[4.5rem]">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo light />

        <nav className="hidden items-center gap-7 text-sm font-medium text-white/80 lg:flex">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link text-white/80 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {phone ? (
            <TrackedCta href={phone} event="phone_click" className="text-sm font-semibold text-white">
              {company.phone}
            </TrackedCta>
          ) : null}
          {whatsapp ? (
            <TrackedCta
              href={whatsapp}
              event="whatsapp_click"
              className="hidden text-sm font-semibold text-white lg:inline"
              external
            >
              WhatsApp
            </TrackedCta>
          ) : null}
          <ButtonLink href="/teklif" variant="primary" className="px-4 py-2.5">
            Teklif Al
          </ButtonLink>
        </div>

        <MobileNav
          phoneHref={phone || undefined}
          phoneLabel={hasPhone() ? company.phone : undefined}
          whatsappHref={whatsapp || undefined}
        />
      </div>
    </header>
  );
}
