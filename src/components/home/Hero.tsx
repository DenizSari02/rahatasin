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
    <section className="hero-bleed relative isolate min-h-[100svh] text-white md:min-h-[88vh]">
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
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end gap-5 px-4 pb-[5.75rem] pt-24 sm:gap-10 sm:px-6 md:min-h-[88vh] md:pb-10 lg:px-8 lg:pb-14">
        <div className="max-w-3xl">
          <p
            className="hero-stagger mb-2 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent sm:mb-4"
            style={{ ["--d" as string]: "0.05s" }}
          >
            {homeMarketing.heroBadge}
          </p>
          <h1
            className="hero-stagger text-[1.85rem] font-bold leading-[1.12] sm:text-5xl lg:text-6xl"
            style={{ ["--d" as string]: "0.12s" }}
          >
            Türkiye’nin Her Noktasında{" "}
            <span className="text-accent">Nakliyat</span>
          </h1>
          <p
            className="hero-stagger mt-3 max-w-xl text-sm leading-6 text-white/85 sm:mt-5 sm:text-lg sm:leading-7"
            style={{ ["--d" as string]: "0.2s" }}
          >
            Şehir içi ve şehirler arası evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma. Ücretsiz fiyat teklifi
            alın.
          </p>
          <div className="hero-stagger mt-5 hidden flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8 sm:flex" style={{ ["--d" as string]: "0.28s" }}>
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
        <div className="hero-stagger max-w-4xl md:mb-0" style={{ ["--d" as string]: "0.38s" }}>
          <RoutePicker options={options} catalogSlugs={catalogSlugs} />
        </div>
      </div>
    </section>
  );
}
