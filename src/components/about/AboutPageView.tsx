import { TrackedCta } from "@/components/analytics/TrackedCta";
import { TurkeyCoverage } from "@/components/about/TurkeyCoverage";
import { Reveal } from "@/components/motion/Reveal";
import { PageBreadcrumb } from "@/components/seo/PageBreadcrumb";
import { CoverImage } from "@/components/ui/CoverImage";
import { ButtonLink, Section, SectionHeading } from "@/components/ui/Section";
import { aboutBreadcrumbs } from "@/lib/breadcrumbs";
import { company, hasPhone, hasWhatsapp, phoneHref } from "@/lib/company";
import { ABOUT_IMAGES } from "@/lib/media";
import { whatsappUrl } from "@/lib/whatsapp";

const cargoCards = [
  {
    title: "Komple Yük Taşıma",
    text: "Aracın tamamını kullanacak yükleriniz için.",
    image: ABOUT_IMAGES.fullLoad,
    alt: "Komple ticari yük nakliyesi",
  },
  {
    title: "Parsiyel Yük Taşıma",
    text: "Aracın tamamını doldurmayan yükleriniz için.",
    image: ABOUT_IMAGES.partial,
    alt: "Parsiyel ticari yük",
  },
  {
    title: "Paletli Yük Taşıma",
    text: "Paletli ürün, hammadde ve ticari malzemeler için.",
    image: ABOUT_IMAGES.commercial,
    alt: "Paletli ticari yükleme",
  },
  {
    title: "Makine ve Ekipman Taşıma",
    text: "Makine, ekipman ve işletme malzemeleriniz için.",
    image: ABOUT_IMAGES.mission,
    alt: "Makine ve ekipman nakliyesi",
  },
  {
    title: "Ticari Ürün Taşıma",
    text: "Ürün, koli ve işletme sevkiyatlarınız için.",
    image: ABOUT_IMAGES.vision,
    alt: "Ticari ürün sevkiyatı",
  },
  {
    title: "Kamyon / Kamyonet Nakliye",
    text: "Yükün hacmine göre kamyonet, kamyon veya tır seçenekleri.",
    image: ABOUT_IMAGES.household,
    alt: "Kamyon ve kamyonet nakliye",
  },
];

const steps = [
  {
    title: "Yük bilgilerinizi girin",
    text: "Nereden alınacak, nereye gidecek? Yük türü, miktarı ve yükleme tarihini paylaşın.",
  },
  {
    title: "Talebinizi gönderin",
    text: "Yük ve rota bilgilerinizi göndererek nakliye teklifinizi isteyin.",
  },
  {
    title: "Teklifi görüşelim",
    text: "Fiyat, araç ve taşıma detayları için sizinle iletişime geçelim.",
  },
];

const reasons = [
  {
    title: "Tek formda teklif",
    text: "Yük ve rota bilgilerinizi bir kez girmeniz yeterli.",
  },
  {
    title: "Komple veya parsiyel",
    text: "Bir palet de olsa, komple araçlık yük de olsa talebinizi iletebilirsiniz.",
  },
  {
    title: "Yüke uygun araç",
    text: "Kamyonet, kamyon veya tır ihtiyacı yükünüze göre belirlenir.",
  },
  {
    title: "Şehir içi ve şehirler arası",
    text: "Türkiye genelindeki yükleriniz için teklif isteyebilirsiniz.",
  },
  {
    title: "Hızlı geri dönüş",
    text: "Talebinizi gönderin, nakliye detaylarını birlikte netleştirelim.",
  },
];

const aboutWhatsappMessage = "Merhaba, işletme yükümüz için nakliye teklifi almak istiyorum.";

export function AboutPageView() {
  const whatsapp = hasWhatsapp() ? whatsappUrl(aboutWhatsappMessage) : "";
  const phone = hasPhone() ? phoneHref() : "";
  const crumbs = aboutBreadcrumbs();

  return (
    <>
      <section className="hero-bleed relative isolate min-h-[72vh] overflow-hidden text-white sm:min-h-[84vh]">
        <div className="hero-parallax-layer absolute inset-0">
          <CoverImage
            src={ABOUT_IMAGES.hero}
            alt="Ticari yük nakliyesi ve lojistik operasyon"
            priority
            sizes="100vw"
            motion="hero"
            className="object-cover object-center"
          />
        </div>
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:min-h-[84vh] sm:px-6 sm:pb-20 lg:px-8">
          <PageBreadcrumb items={crumbs} />
          <p
            className="hero-stagger mb-4 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
            style={{ ["--d" as string]: "0.06s" }}
          >
            {company.companyName}
          </p>
          <h1
            className="hero-stagger max-w-4xl text-[2.15rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ ["--d" as string]: "0.14s" }}
          >
            Ticari yük nakliyesinde hızlı ve pratik çözüm
          </h1>
          <p
            className="hero-stagger mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg"
            style={{ ["--d" as string]: "0.22s" }}
          >
            RahaTaşı ile şehir içi ve şehirler arası ticari yükleriniz için kolayca nakliye teklifi alabilirsiniz. Yükün
            nereden alınacağını, nereye gideceğini ve yük detaylarını paylaşın; nakliye fiyatı ve taşıma detayları için
            sizinle iletişime geçelim.
          </p>
          <div className="hero-stagger mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "0.3s" }}>
            <ButtonLink href="/teklif" variant="primary">
              Teklif Al
            </ButtonLink>
            {whatsapp ? (
              <TrackedCta
                href={whatsapp}
                event="whatsapp_click"
                className="btn-premium inline-flex items-center justify-center rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
                external
              >
                WhatsApp’tan Sor
              </TrackedCta>
            ) : null}
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading title="Nasıl çalışır?" />
        <ol className="about-timeline grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal className="h-full rounded-2xl border border-navy/10 bg-white p-6">
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-xs font-bold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-sand">
        <SectionHeading
          title="Hangi yükleri taşıtabilirsiniz?"
          description="Paletten komple araçlık yüke kadar farklı ticari yükleriniz için teklif isteyebilirsiniz."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {cargoCards.map((card) => (
            <article key={card.title} className="group card-lift overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative h-48 overflow-hidden sm:h-56">
                <CoverImage src={card.image} alt={card.alt} sizes="(max-width: 768px) 100vw, 50vw" motion="card" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-xl font-semibold text-navy">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <section className="bg-navy py-16 text-white lg:py-20">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="editorial-title text-center text-3xl sm:text-4xl">Neden {company.companyName}?</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/12 bg-white/6 p-5 sm:p-6">
                <h3 className="font-semibold text-accent">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">{item.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="overflow-hidden rounded-2xl bg-sand">
            <div className="relative h-44 sm:h-52">
              <CoverImage
                src={ABOUT_IMAGES.vision}
                alt="Şehirler arası ticari yük nakliyesi"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="px-6 py-7 sm:px-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Yön</p>
              <h2 className="editorial-title mt-3 text-2xl text-navy sm:text-3xl">Vizyonumuz</h2>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                İşletmeler için nakliye teklifi almayı daha hızlı ve kolay hale getirmek.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-2xl bg-sand">
            <div className="relative h-44 sm:h-52">
              <CoverImage
                src={ABOUT_IMAGES.mission}
                alt="Kamyon ile ticari yük nakliyesi"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="px-6 py-7 sm:px-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Yaklaşım</p>
              <h2 className="editorial-title mt-3 text-2xl text-navy sm:text-3xl">Misyonumuz</h2>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                Yükünüze ve rotanıza uygun nakliye seçeneğini hızlıca belirlemek.
              </p>
            </div>
          </article>
        </div>
      </Section>

      <section className="bg-navy py-16 text-white lg:py-20">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Türkiye</p>
              <h2 className="editorial-title mt-3 text-3xl sm:text-4xl">Türkiye Geneli Nakliye</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Şehir içi veya şehirler arası fark etmez. Yükün nereden alınacağını, nereye gideceğini ve yük detaylarını
                gönderin; nakliye teklifi için sizinle iletişime geçelim.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Türkiye’nin 81 iline yönelik nakliye talebi oluşturabilirsiniz.
              </p>
            </div>
            <TurkeyCoverage />
          </div>
        </Reveal>
      </section>

      <Section>
        <div className="surface-glow rounded-2xl bg-navy px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <h2 className="editorial-title mx-auto max-w-3xl text-3xl sm:text-4xl lg:text-5xl">
            Yükünüz için fiyat alın
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            Nereden nereye gidecek? Ne taşıyacaksınız? Yük bilgilerinizi gönderin, nakliye teklifi için sizinle iletişime
            geçelim.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/teklif" variant="primary">
              Teklif Al
            </ButtonLink>
            {whatsapp ? (
              <TrackedCta
                href={whatsapp}
                event="whatsapp_click"
                className="btn-premium inline-flex items-center justify-center rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
                external
              >
                WhatsApp’tan Sor
              </TrackedCta>
            ) : null}
            {phone ? (
              <TrackedCta
                href={phone}
                event="phone_click"
                className="btn-premium inline-flex items-center justify-center rounded-lg border border-white/35 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Hemen Ara
              </TrackedCta>
            ) : null}
          </div>
          <p className="mt-6 text-xs text-white/50">{company.companyName}</p>
        </div>
      </Section>
    </>
  );
}
