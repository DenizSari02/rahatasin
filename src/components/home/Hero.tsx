import { RoutePicker } from "@/components/home/RoutePicker";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import { CoverImage } from "@/components/ui/CoverImage";
import { ButtonLink } from "@/components/ui/Section";
import { company, hasPhone, hasWhatsapp, phoneHref } from "@/lib/company";
import type { LocationOption } from "@/lib/constants";
import { homeMarketing } from "@/lib/marketing";
import { HOME_HERO_IMAGE } from "@/lib/media";
import { generalWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export function Hero({
  options,
  catalogSlugs,
}: {
  options: LocationOption[];
  catalogSlugs: string[];
}) {
  const phone = hasPhone() ? phoneHref() : "";
  const whatsapp = hasWhatsapp() ? whatsappUrl(generalWhatsappMessage()) : "";

  return (
    <section className="hero-bleed relative isolate min-h-[calc(100svh-5.75rem)] text-white md:min-h-[88vh]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="hero-parallax-layer absolute inset-0">
          <CoverImage
            src={HOME_HERO_IMAGE}
            alt="Şehirler arası evden eve nakliyat"
            priority
            sizes="100vw"
            motion="hero"
            className="object-cover object-center"
          />
        </div>
        <div className="hero-overlay absolute inset-0" />
      </div>
      <div className="relative mx-auto flex min-h-[calc(100svh-5.75rem)] max-w-7xl flex-col justify-end gap-10 px-4 pb-24 pt-28 sm:px-6 md:min-h-[88vh] md:pb-10 lg:px-8 lg:pb-14">
        <div className="max-w-3xl">
          <p
            className="hero-stagger mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
            style={{ ["--d" as string]: "0.05s" }}
          >
            {homeMarketing.heroBadge}
          </p>
          <h1
            className="hero-stagger text-4xl font-bold leading-[1.12] sm:text-5xl lg:text-6xl"
            style={{ ["--d" as string]: "0.12s" }}
          >
            Türkiye’nin Her Noktasında{" "}
            <span className="text-accent">Nakliyat</span>
          </h1>
          <p
            className="hero-stagger mt-5 max-w-xl text-base leading-7 text-white/85 sm:text-lg"
            style={{ ["--d" as string]: "0.2s" }}
          >
            Şehir içi ve şehirler arası evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma. Ücretsiz fiyat teklifi
            alın.
          </p>
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ ["--d" as string]: "0.28s" }}>
            <ButtonLink href="/teklif" variant="primary">
              {homeMarketing.heroCta}
            </ButtonLink>
            {whatsapp ? (
              <TrackedCta
                href={whatsapp}
                event="whatsapp_click"
                className="border-b border-white/40 pb-1 text-sm font-semibold text-white"
                external
              >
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
        <div className="hero-stagger mb-20 max-w-4xl md:mb-0" style={{ ["--d" as string]: "0.38s" }}>
          <RoutePicker options={options} catalogSlugs={catalogSlugs} />
        </div>
      </div>
    </section>
  );
}
