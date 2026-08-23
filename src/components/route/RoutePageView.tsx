import Link from "next/link";
import { RouteViewTracker } from "@/components/analytics/RouteViewTracker";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import { CampaignBanner } from "@/components/campaign/CampaignBanner";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { DestinationSplit } from "@/components/route/DestinationSplit";
import { ReturnVehicleBlock } from "@/components/route/ReturnVehicleBlock";
import { RouteServiceCards } from "@/components/route/RouteServiceCards";
import { RouteSpine } from "@/components/route/RouteSpine";
import { RouteSubnav } from "@/components/route/RouteSubnav";
import { PageBreadcrumb } from "@/components/seo/PageBreadcrumb";
import { CoverImage } from "@/components/ui/CoverImage";
import { FaqList } from "@/components/ui/FaqList";
import { ButtonLink, Section } from "@/components/ui/Section";
import { routeBreadcrumbs } from "@/lib/breadcrumbs";
import { company, hasPhone, hasWhatsapp, hasWorkingHours, phoneHref } from "@/lib/company";
import type { RouteContent } from "@/lib/content";
import type { LocationOption } from "@/lib/constants";
import { getCityHubForLocation } from "@/lib/hubs";
import { buildRouteMarketing } from "@/lib/marketing";
import { getLocationMedia, getRouteHeroMedia } from "@/lib/media";
import type { RouteRecord } from "@/lib/routes";
import { getRelatedLinkGroups } from "@/lib/routes";
import { routeWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

type Props = {
  route: RouteRecord;
  content: RouteContent;
  options: LocationOption[];
  quoteFrom?: string;
  quoteTo?: string;
};

export function RoutePageView({ route, content, options, quoteFrom, quoteTo }: Props) {
  const message = routeWhatsappMessage(route.from.name, route.to.name);
  const whatsapp = hasWhatsapp() ? whatsappUrl(message) : "";
  const phone = hasPhone() ? phoneHref() : "";
  const groups = getRelatedLinkGroups(route, 8);
  const crumbs = routeBreadcrumbs(route);
  const destHub = getCityHubForLocation(route.to.slug);
  const originHub = getCityHubForLocation(route.from.slug);
  const hero = getRouteHeroMedia(route.from, route.to);
  const splitMedia = getLocationMedia(route.from);
  const marketing = buildRouteMarketing(route.from.name, route.to.name);
  const analytics = {
    origin: route.from.slug,
    destination: route.to.slug,
    routeSlug: route.slug,
  };
  const formFrom = quoteFrom || route.from.slug;
  const formTo = quoteTo || route.to.slug;

  return (
    <>
      <RouteViewTracker
        origin={route.from.slug}
        destination={route.to.slug}
        routeSlug={route.slug}
      />
      <section className="hero-bleed relative isolate min-h-[68vh] text-white sm:min-h-[84vh]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="hero-parallax-layer absolute inset-0">
            <CoverImage
              src={hero.src}
              alt={hero.alt}
              priority
              sizes="100vw"
              motion="hero"
              className="object-cover object-[center_35%] sm:object-[center_30%]"
            />
          </div>
          <div className="hero-overlay-soft absolute inset-0" />
        </div>
        <div className="relative mx-auto flex min-h-[68vh] max-w-7xl flex-col justify-end px-4 pb-24 pt-28 sm:min-h-[84vh] sm:px-6 sm:pb-28 lg:px-8">
          <PageBreadcrumb items={crumbs} />
          <p
            className="hero-stagger mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent"
            style={{ ["--d" as string]: "0.08s" }}
          >
            Rotanıza özel
          </p>
          <h1 className="sr-only">{content.h1}</h1>
          <p
            className="hero-stagger max-w-3xl font-semibold tracking-tight"
            aria-hidden="true"
            style={{ ["--d" as string]: "0.14s" }}
          >
            <span className="block text-[2.4rem] leading-[0.95] sm:text-6xl lg:text-7xl">{route.from.name}</span>
            <span className="mt-1 block text-[2.4rem] leading-[0.95] sm:text-6xl lg:text-7xl">
              <span className="font-light text-accent" aria-hidden="true">
                →{" "}
              </span>
              {route.to.name}
            </span>
            <span className="mt-4 block text-lg font-normal tracking-[0.18em] text-white/80 sm:text-2xl">
              Evden Eve Nakliyat
            </span>
          </p>
          <p
            className="hero-stagger mt-6 max-w-lg text-base leading-7 text-white/82 sm:text-lg"
            style={{ ["--d" as string]: "0.22s" }}
          >
            {content.heroLead}
          </p>
          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ ["--d" as string]: "0.3s" }}>
            <ButtonLink href="#teklif-form" variant="primary">
              Fiyat Teklifi Al
            </ButtonLink>
            {whatsapp ? (
              <TrackedCta
                href={whatsapp}
                event="whatsapp_click"
                params={analytics}
                className="btn-premium inline-flex border-b border-white/40 pb-1 text-sm font-semibold text-white"
                external
              >
                WhatsApp
              </TrackedCta>
            ) : null}
            {phone ? (
              <TrackedCta
                href={phone}
                event="phone_click"
                params={analytics}
                className="text-sm text-white/70 hover:text-white"
              >
                {company.phone}
              </TrackedCta>
            ) : null}
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:-mt-14 sm:px-6 lg:px-8">
        <Reveal className="route-strip px-2 py-6 sm:px-4">
          <RouteSpine from={route.from.name} to={route.to.name} />
          <p className="mt-5 text-center text-sm tracking-[0.04em] text-muted">
            <span className="font-medium text-navy">{content.distanceLabel.replace("yaklaşık ", "~")}</span>
            <span className="mx-3 text-navy/25" aria-hidden="true">
              /
            </span>
            <span className="font-medium text-navy">{content.durationLabel.replace("yaklaşık ", "~")}</span>
          </p>
        </Reveal>
      </div>

      <RouteSubnav />
      <CampaignBanner routeSlug={route.slug} />

      <Section id="ozet">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Bu rota için nakliye</p>
          <h2 className="editorial-title mt-4 text-3xl text-navy sm:text-5xl">{content.headings.summary}</h2>
          <p className="route-copy mt-6 text-lg leading-8 text-muted">{content.summary}</p>
          {(originHub || destHub) && (
            <p className="mt-8 text-sm text-muted">
              {originHub ? (
                <Link href={`/${originHub.slug}`} className="text-navy hover:text-accent">
                  {originHub.location.name} nakliyat
                </Link>
              ) : null}
              {originHub && destHub ? <span className="mx-2 text-navy/30">·</span> : null}
              {destHub ? (
                <Link href={`/${destHub.slug}`} className="text-navy hover:text-accent">
                  {destHub.location.name} nakliyat
                </Link>
              ) : null}
            </p>
          )}
        </div>
      </Section>

      <Section id="kapsam" className="pt-4 lg:pt-8">
        <DestinationSplit
          title={content.splitTitle}
          lead={content.splitLead}
          ctaHref="#teklif-form"
          ctaLabel={content.splitCta}
          media={splitMedia}
          reverse={false}
        />
      </Section>

      <Section className="bg-sand">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Lokasyon notu</p>
        <h2 className="editorial-title mt-3 max-w-3xl text-3xl text-navy sm:text-4xl">{content.headings.knowledge}</h2>
        <p className="route-copy mt-4 max-w-3xl text-muted">{content.insightLead}</p>
        <ol className="mt-12 max-w-3xl space-y-8">
          {content.insightPoints.map((item, index) => (
            <li key={item.title} className="grid gap-2 sm:grid-cols-[4rem_1fr]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h3 className="text-xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="hizmetler">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Hizmetler</p>
        <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">{content.headings.service}</h2>
        <p className="route-copy mt-4 max-w-3xl text-muted">
          {route.from.name} {route.to.name} evden eve nakliyat hattında parça eşya ve öğrenci eşyası da
          değerlendirilir.
        </p>
        <RouteServiceCards route={route} content={content} />
        <h3 className="mt-14 text-lg font-semibold text-navy">{content.headings.vehicles}</h3>
        <p className="route-copy mt-3 max-w-3xl text-muted">{content.vehicles}</p>
      </Section>

      {content.showParsiyelBlock ? (
        <Section className="bg-sand">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Parça eşya</p>
          <h2 className="editorial-title mt-3 max-w-2xl text-3xl text-navy sm:text-4xl">{content.parsiyelTitle}</h2>
          <p className="route-copy mt-4 max-w-3xl text-muted">{content.parsiyelLead}</p>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {content.parsiyelPoints.map((item) => (
              <article key={item.title}>
                <h3 className="font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Section>
      ) : null}

      <Section id="donus" className="bg-navy">
        <ReturnVehicleBlock
          from={route.from.name}
          to={route.to.name}
          marketing={marketing}
          whatsappMessage={message}
          analytics={analytics}
        />
      </Section>

      <Section id="fiyatlar">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Fiyatlandırma</p>
        <h2 className="editorial-title mt-3 max-w-3xl text-3xl text-navy sm:text-4xl">{content.headings.price}</h2>
        <p className="route-copy mt-4 max-w-3xl text-muted">{content.priceIntro}</p>
        <ol className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {content.priceFactors.map((item, index) => (
            <li key={item.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <ButtonLink href="#teklif-form" variant="primary">
            {content.priceCta}
          </ButtonLink>
        </div>
      </Section>

      <Section id="teslim" className="bg-sand">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Varış</p>
        <h2 className="editorial-title mt-3 max-w-3xl text-3xl text-navy sm:text-4xl">{content.headings.coverage}</h2>
        <p className="route-copy mt-4 max-w-3xl text-muted">{content.izmirLoading}</p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {content.loadingZones.map((zone) => (
            <article key={zone.name}>
              <h3 className="font-semibold text-navy">{zone.name}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{zone.text}</p>
            </article>
          ))}
        </div>
        <h3 className="mt-14 text-lg font-semibold text-navy">Önemli teslim bölgeleri</h3>
        <p className="route-copy mt-3 max-w-3xl text-muted">{content.arrival}</p>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-navy">
          {content.arrivalDistricts.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Section>

      <Section id="teklif-form">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Teklif</p>
            <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">{content.formTitle}</h2>
            <p className="route-copy mt-4 text-muted">{content.formLead}</p>
            <ul className="mt-6 space-y-1.5 text-sm text-muted">
              {phone ? <li>Telefon: {company.phone}</li> : null}
              {whatsapp ? <li>WhatsApp üzerinden de fiyat sorabilirsiniz.</li> : null}
              {hasWorkingHours() ? <li>{company.workingHours}</li> : null}
            </ul>
          </div>
          <QuoteForm
            options={options}
            defaultFrom={formFrom}
            defaultTo={formTo}
            routeSlug={route.slug}
            submitLabel={marketing.submitCta}
          />
        </div>
      </Section>

      <Section id="sss">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">SSS</p>
        <h2 className="editorial-title mt-3 max-w-3xl text-3xl text-navy sm:text-4xl">{content.headings.faq}</h2>
        <div className="mt-8 max-w-3xl">
          <FaqList items={content.faqs} />
        </div>
      </Section>

      {groups.length > 0 ? (
        <Section id="ilgili" className="bg-sand">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Bağlantılar</p>
          <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">İlgili rotalar</h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{group.title}</h3>
                <ul className="mt-4 divide-y divide-navy/10">
                  {group.routes.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${item.slug}`}
                        className="group flex items-center justify-between py-3 text-sm font-medium text-navy"
                      >
                        <span>{item.anchor}</span>
                        <span className="btn-arrow text-accent" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <Section id="teklif" className="bg-navy text-white">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Son adım</p>
          <h2 className="editorial-title mt-3 text-3xl sm:text-5xl">{content.finalTitle}</h2>
          <p className="route-copy mt-5 text-white/75">{content.finalLead}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="#teklif-form" variant="primary">
              Fiyat Teklifi Al
            </ButtonLink>
            {whatsapp ? (
              <TrackedCta
                href={whatsapp}
                event="whatsapp_click"
                params={analytics}
                className="text-sm font-semibold text-white/80 hover:text-white"
                external
              >
                WhatsApp
              </TrackedCta>
            ) : null}
          </div>
        </div>
      </Section>
    </>
  );
}