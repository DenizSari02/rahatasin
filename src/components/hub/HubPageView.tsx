import Link from "next/link";
import { HubDemandPicker } from "@/components/hub/HubDemandPicker";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { PageBreadcrumb } from "@/components/seo/PageBreadcrumb";
import { CoverImage } from "@/components/ui/CoverImage";
import { FaqList } from "@/components/ui/FaqList";
import { ButtonLink, Section } from "@/components/ui/Section";
import { districtHubBreadcrumbs, hubBreadcrumbs } from "@/lib/breadcrumbs";
import type { LocationOption } from "@/lib/constants";
import type { CityHubContent } from "@/lib/hub-content";
import type { CityHubRecord } from "@/lib/hubs";
import { getLocationMedia } from "@/lib/media";
import { districtLandingPath, type Place } from "@/lib/places";
import { buildDemandHref } from "@/lib/place-resolve";
import { relatedAnchor } from "@/lib/routes";
import { buildHubSlug } from "@/lib/route-slug";
import { slugifyTr } from "@/lib/utils";

const FEATURED_DESTINATIONS = ["istanbul", "ankara", "izmir", "antalya", "bursa", "adana"];

type Props = {
  hub: CityHubRecord;
  content: CityHubContent;
  options: LocationOption[];
  catalogSlugs: string[];
  district?: Place;
};

export function HubPageView({ hub, content, options, catalogSlugs, district }: Props) {
  const city = hub.location;
  const scopeName = district?.name ?? city.name;
  const media = getLocationMedia(city);
  const crumbs = district
    ? districtHubBreadcrumbs({
        provinceName: city.name,
        provincePath: `/${buildHubSlug(city.slug)}`,
        districtName: district.name,
        districtPath: districtLandingPath(district),
      })
    : hubBreadcrumbs(hub);
  const outboundAll = hub.relatedRoutes.filter((route) => route.from.slug === city.slug);
  const inboundAll = hub.relatedRoutes.filter((route) => route.to.slug === city.slug);
  const outboundRoutes = (outboundAll.some((route) => route.indexable)
    ? outboundAll.filter((route) => route.indexable)
    : outboundAll
  ).slice(0, 6);
  const inboundRoutes = (inboundAll.some((route) => route.indexable)
    ? inboundAll.filter((route) => route.indexable)
    : inboundAll
  ).slice(0, 6);
  const originId = district?.id ?? city.slug;
  const featured = FEATURED_DESTINATIONS.filter((slug) => slug !== city.slug);

  return (
    <>
      <section className="hero-bleed relative isolate min-h-[68vh] text-white sm:min-h-[78vh]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="hero-parallax-layer absolute inset-0">
            <CoverImage
              src={media.src}
              alt={media.alt}
              priority
              sizes="100vw"
              motion="hero"
              className="object-cover object-[center_32%]"
            />
          </div>
          <div className="hero-overlay-soft absolute inset-0" />
        </div>
        <div className="relative mx-auto flex min-h-[68vh] max-w-7xl flex-col justify-end px-4 pb-24 pt-28 sm:min-h-[78vh] sm:px-6 sm:pb-16 lg:px-8">
          <PageBreadcrumb items={crumbs} />
          <p
            className="hero-stagger mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent"
            style={{ ["--d" as string]: "0.08s" }}
          >
            {district ? `${city.name} / ${district.name}` : city.region}
          </p>
          <h1 className="sr-only">{content.h1}</h1>
          <p
            className="hero-stagger max-w-3xl text-[2.6rem] font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
            aria-hidden="true"
            style={{ ["--d" as string]: "0.12s" }}
          >
            {scopeName}
            <span className="mt-3 block text-xl font-normal tracking-[0.16em] text-white/80 sm:text-3xl">Nakliyat</span>
          </p>
          <p className="hero-stagger mt-6 max-w-xl text-base leading-7 text-white/82" style={{ ["--d" as string]: "0.2s" }}>
            {content.lead}
          </p>
          <div className="hero-stagger mt-10" style={{ ["--d" as string]: "0.28s" }}>
            <ButtonLink href="#teklif" variant="primary">
              Fiyat Teklifi Al
            </ButtonLink>
          </div>
        </div>
      </section>

      <Section>
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Varış seçimi</p>
          <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-5xl">
            {scopeName}’dan nereye taşımak istiyorsunuz?
          </h2>
        </div>
        <div className="mt-8 max-w-2xl border-t border-navy/10 pt-6">
          <HubDemandPicker originId={originId} originName={scopeName} options={options} catalogSlugs={catalogSlugs} />
        </div>
      </Section>

      <Section className="bg-sand">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">{scopeName}</p>
        <h2 className="editorial-title mt-3 max-w-3xl text-3xl text-navy sm:text-4xl">{scopeName} nakliyat</h2>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{content.summary}</p>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted">{content.logistics}</p>
      </Section>

      <Section>
        <h2 className="editorial-title text-3xl text-navy">Önemli rotalar</h2>
        <ul className="mt-8 divide-y divide-navy/10">
          {featured.map((slug) => {
            const option = options.find((item) => item.id === slug);
            const href = buildDemandHref(originId, slug, catalogSlugs);
            if (!href) return null;
            return (
              <li key={slug}>
                <Link href={href} className="flex justify-between py-3 text-sm font-medium text-navy">
                  {scopeName} → {option?.provinceName ?? option?.name ?? slug}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
        {outboundRoutes.length > 0 ? (
          <div className="mt-12">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{city.name} çıkışlı katalog</h3>
            <ul className="mt-4 divide-y divide-navy/10">
              {outboundRoutes.map((route) => (
                <li key={`out-${route.slug}`}>
                  <Link href={`/${route.slug}`} className="flex justify-between py-3 text-sm font-medium text-navy">
                    {relatedAnchor(hub.slug, route)}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {inboundRoutes.length > 0 ? (
          <div className="mt-10">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{city.name} varışlı katalog</h3>
            <ul className="mt-4 divide-y divide-navy/10">
              {inboundRoutes.map((route) => (
                <li key={`in-${route.slug}`}>
                  <Link href={`/${route.slug}`} className="flex justify-between py-3 text-sm font-medium text-navy">
                    {relatedAnchor(hub.slug, route)}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Section>

      <Section className="bg-sand">
        <h2 className="editorial-title text-3xl text-navy">{city.name}’da hizmet verilen ilçeler</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{content.districtsLead}</p>
        <ul className="mt-8 columns-2 gap-x-10 text-sm text-navy sm:columns-3 lg:columns-4">
          {content.districtNames.map((name) => {
            const href = `/${city.slug}/${slugifyTr(name)}-nakliyat`;
            return (
              <li key={name} className="mb-2 break-inside-avoid">
                <Link href={href} className="hover:text-accent">
                  {name}
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section>
        <h2 className="editorial-title max-w-2xl text-3xl text-navy">Evden eve ve parça eşya</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
          {scopeName} çıkışlı ve varışlı taleplerde evden eve nakliyat, parça eşya, öğrenci eşyası ve ihtiyaç halinde
          ofis taşıma değerlendirilir. Paketleme, sigorta, montaj veya dış cephe asansörü ihtiyacı formda sorulur;
          bu sayfada vaat edilmez.
        </p>
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <article>
            <h3 className="text-lg font-semibold text-navy">Evden eve</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{content.komple}</p>
          </article>
          <article>
            <h3 className="text-lg font-semibold text-navy">Parça eşya</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{content.parsiyel}</p>
          </article>
        </div>
        <h3 className="mt-12 text-lg font-semibold text-navy">Ofis taşıma ve ek ihtiyaçlar</h3>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{content.commercial}</p>
      </Section>

      <Section className="bg-navy text-white">
        <h2 className="editorial-title text-3xl">Fiyat nasıl belirlenir?</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2">
          {content.priceFactors.map((item, index) => (
            <li key={item.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="sss">
        <h2 className="editorial-title text-3xl text-navy">{scopeName} nakliyat hakkında sorular</h2>
        <div className="mt-8 max-w-3xl">
          <FaqList items={content.faqs} />
        </div>
      </Section>

      <Section id="teklif" className="bg-sand">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h2 className="editorial-title text-3xl text-navy">{scopeName} nakliyat fiyatı alın</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Yük, adres ve tarih bilgisiyle size özel teklif hazırlanır. Sabit tarife yayınlanmaz.
            </p>
          </div>
          <QuoteForm options={options} defaultFrom={originId} submitLabel="Fiyat Teklifi İste" />
        </div>
      </Section>
    </>
  );
}