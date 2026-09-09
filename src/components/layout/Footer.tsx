import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import {
  company,
  hasAddress,
  hasEmail,
  hasPhone,
  hasWhatsapp,
  mailtoHref,
  phoneHref,
} from "@/lib/company";
import { featuredCityHubs } from "@/lib/hubs";
import { footerServices } from "@/lib/nav";
import { getLaunchShowcaseRoutes } from "@/lib/routes";
import { generalWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  const popular = getLaunchShowcaseRoutes(6);
  const hubs = featuredCityHubs(3);
  const phone = hasPhone() ? phoneHref() : "";
  const mail = hasEmail() ? mailtoHref() : "";
  const whatsapp = hasWhatsapp() ? whatsappUrl(generalWhatsappMessage()) : "";

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <BrandLogo light />
          <p className="route-copy mt-4 text-sm text-white/70">
            {company.city} merkezli ticari yük talep platformu. Şehir içi, ilçeler arası ve Türkiye illeri arasında komple,
            parsiyel ve paletli yük talepleri toplanır ve ilgili yetkili işletmeye yönlendirilir.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">Hizmetler</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {footerServices.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">Popüler rotalar</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {popular.map((route) => (
              <li key={route.slug}>
                <Link href={`/${route.slug}`}>
                  {route.from.name} → {route.to.name}
                </Link>
              </li>
            ))}
            {hubs.map((hub) => (
              <li key={hub.slug}>
                <Link href={`/${hub.slug}`}>{hub.location.name} Nakliyat</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">İletişim</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {phone ? (
              <li>
                <TrackedCta href={phone} event="phone_click">
                  {company.phone}
                </TrackedCta>
              </li>
            ) : null}
            {mail ? (
              <li>
                <a href={mail}>{company.email}</a>
              </li>
            ) : null}
            {hasAddress() ? <li>{company.address}</li> : <li>{company.city}</li>}
            {whatsapp ? (
              <li>
                <TrackedCta href={whatsapp} event="whatsapp_click" external>
                  WhatsApp
                </TrackedCta>
              </li>
            ) : null}
            <li>
              <Link href="/iletisim">İletişim sayfası</Link>
            </li>
            <li>
              <Link href="/hakkimizda">Hakkımızda</Link>
            </li>
            <li>
              <Link href="/gizlilik-politikasi">Gizlilik politikası</Link>
            </li>
            <li>
              <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {company.companyName}. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
