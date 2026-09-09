import { QuoteForm } from "@/components/quote/QuoteForm";
import { RouteSpine } from "@/components/route/RouteSpine";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import { CoverImage } from "@/components/ui/CoverImage";
import { ButtonLink, Section } from "@/components/ui/Section";
import { company, hasPhone, hasWhatsapp, phoneHref } from "@/lib/company";
import type { LocationOption } from "@/lib/constants";
import { routeDistanceKm } from "@/lib/distance";
import { getLocation } from "@/lib/locations";
import { HOME_HERO_IMAGE, SERVICE_IMAGES, getLocationMedia } from "@/lib/media";
import type { Place } from "@/lib/places";
import { placeLabel } from "@/lib/places";
import { formatHoursRange, formatKm } from "@/lib/utils";
import { quoteWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export function QuoteRequestView({
  origin,
  destination,
  options,
}: {
  origin: Place;
  destination: Place;
  options: LocationOption[];
}) {
  const fromName = placeLabel(origin);
  const toName = placeLabel(destination);
  const fromLoc = getLocation(origin.provinceSlug);
  const toLoc = getLocation(destination.provinceSlug);
  const km = fromLoc && toLoc ? routeDistanceKm(fromLoc, toLoc) : 0;
  const media = toLoc ? getLocationMedia(toLoc) : { src: HOME_HERO_IMAGE, alt: "Nakliye" };
  const whatsapp = hasWhatsapp()
    ? whatsappUrl(quoteWhatsappMessage({ name: "", fromName, toName, cargoType: "", date: "" }))
    : "";
  const phone = hasPhone() ? phoneHref() : "";
  const samePlace = origin.id === destination.id;
  const h1 = samePlace
    ? `${origin.name} Nakliyat`
    : `${origin.name} ${destination.name} Nakliyat`;
  const visualFrom = origin.name;
  const visualTo = samePlace ? `${destination.name} içi` : destination.name;

  return (
    <>
      <section className="hero-bleed relative isolate min-h-[70vh] text-white sm:min-h-[82vh]">
        <div className="absolute inset-0 overflow-hidden">
          <CoverImage src={media.src} alt={media.alt} priority sizes="100vw" motion="hero" className="object-cover object-[center_32%]" />
          <div className="hero-overlay-soft absolute inset-0" />
        </div>
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-4 pb-20 pt-28 sm:min-h-[82vh] sm:px-6 lg:px-8">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            {samePlace ? "Şehir içi ticari nakliyat" : "Rotanıza özel"}
          </p>
          <h1 className="sr-only">{h1}</h1>
          <p className="max-w-3xl font-semibold tracking-tight" aria-hidden="true">
            <span className="block text-[2.4rem] leading-[0.95] sm:text-6xl">{visualFrom}</span>
            <span className="mt-1 block text-[2.4rem] leading-[0.95] sm:text-6xl">
              <span className="font-light text-accent">→ </span>
              {visualTo}
            </span>
            <span className="mt-4 block text-lg font-normal tracking-[0.18em] text-white/80 sm:text-2xl">
              Nakliyat
            </span>
          </p>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/82">
            {samePlace
              ? `${fromName} içinde ticari yük, paletli ürün ve ekipman talebinizi paylaşın; ilgili yetkili işletmeye yönlendirilir.`
              : `${fromName}’dan ${toName}’a ticari yük talebinizi paylaşın; ilgili yetkili işletmeye yönlendirilir.`}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="#teklif-form" variant="primary">
              Ücretsiz Teklif Al
            </ButtonLink>
            {whatsapp ? (
              <TrackedCta href={whatsapp} event="whatsapp_click" className="border-b border-white/40 pb-1 text-sm font-semibold text-white" external>
                WhatsApp
              </TrackedCta>
            ) : null}
            {phone ? (
              <TrackedCta href={phone} event="phone_click" className="text-sm text-white/70 hover:text-white">
                {company.phone}
              </TrackedCta>
            ) : null}
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="route-strip px-2 py-6">
          <RouteSpine from={visualFrom} to={visualTo} />
          {km > 0 ? (
            <p className="mt-5 text-center text-sm text-muted">
              <span className="font-medium text-navy">~{formatKm(km)}</span>
              <span className="mx-3 text-navy/25">/</span>
              <span className="font-medium text-navy">~{formatHoursRange(km)}</span>
            </p>
          ) : null}
        </div>
      </div>

      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <article>
            <h2 className="text-lg font-semibold text-navy">Fiyat nasıl çıkar</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Sabit tarife yayınlanmaz. Rota, yük hacmi ve tarih bilgisi yetkili işletmeye iletilir.
            </p>
          </article>
          <article>
            <h2 className="text-lg font-semibold text-navy">Araç bilgisi</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Kamyon ve kamyonet tercihi formda belirtilebilir. Seçimi RahaTaşı yapmaz.
            </p>
          </article>
          <article>
            <h2 className="text-lg font-semibold text-navy">Taşıma tipi</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Komple veya parsiyel tercih yükünüzün hacmine göre belirtilir.
            </p>
          </article>
        </div>
      </Section>

      <Section className="bg-sand">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[280px]">
            <CoverImage src={SERVICE_IMAGES.vehicles} alt="Kamyon ve kamyonet nakliye seçenekleri" sizes="50vw" className="object-cover" />
          </div>
          <div>
            <h2 className="editorial-title text-3xl text-navy">Rotanıza uygun taşıma</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              {samePlace
                ? `${fromName} içinde komple ve parsiyel talep bilgisi yeterlidir. Araç seçimini RahaTaşı yapmaz.`
                : `${fromName} çıkışlı ${toName} varışlı komple ve parsiyel talep bilgisi yeterlidir. Araç seçimini RahaTaşı yapmaz.`}
            </p>
          </div>
        </div>
      </Section>

      <Section id="teklif-form">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Teklif</p>
            <h2 className="editorial-title mt-3 text-3xl text-navy">{h1}</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Yük, tarih ve iletişim bilgisiyle talebinizi iletin; ilgili yetkili işletmeye yönlendirilir.
            </p>
          </div>
          <QuoteForm options={options} defaultFrom={origin.id} defaultTo={destination.id} submitLabel="Ücretsiz Teklif Al" />
        </div>
      </Section>

      <Section className="bg-navy text-white">
        <h2 className="editorial-title text-3xl sm:text-5xl">Yük talebinizi iletin</h2>
        <p className="mt-4 max-w-xl text-white/75">Talebiniz ilgili yetkili işletmeye yönlendirilir.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <ButtonLink href="#teklif-form" variant="primary">
            Ücretsiz Teklif Al
          </ButtonLink>
          {whatsapp ? (
            <TrackedCta href={whatsapp} event="whatsapp_click" className="text-sm font-semibold text-white/80" external>
              WhatsApp
            </TrackedCta>
          ) : null}
        </div>
      </Section>
    </>
  );
}