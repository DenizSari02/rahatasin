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
    title: "Komple yük taşıma",
    text: "Bir işletmenin yükünün uygun araçla tek sevkiyat olarak taşınması.",
    image: ABOUT_IMAGES.fullLoad,
    alt: "Komple ticari yük nakliyesi",
  },
  {
    title: "Parsiyel yük taşıma",
    text: "Tam araç gerektirmeyen ticari yükler için parsiyel taşıma talebi.",
    image: ABOUT_IMAGES.partial,
    alt: "Parsiyel ticari yük",
  },
  {
    title: "Paletli yük taşıma",
    text: "Paletli ticari ürün ve malzemelerin şehir içi / şehirler arası taşınması.",
    image: ABOUT_IMAGES.commercial,
    alt: "Paletli ticari yükleme",
  },
  {
    title: "Makine ve ekipman",
    text: "İşletme ekipmanları ve makineler için nakliye talepleri alınır.",
    image: ABOUT_IMAGES.mission,
    alt: "Makine ve ekipman nakliyesi",
  },
  {
    title: "Ticari ürün taşıma",
    text: "Üretici, toptancı, mağaza ve e-ticaret işletmelerinin ürün sevkiyatları.",
    image: ABOUT_IMAGES.vision,
    alt: "Ticari ürün sevkiyatı",
  },
  {
    title: "Kamyon / kamyonet",
    text: "Formda araç tercihi belirtilebilir. Kesin araç tipi yetkili işletme tarafından değerlendirilir.",
    image: ABOUT_IMAGES.household,
    alt: "Kamyon ve kamyonet nakliye",
  },
];

const steps = [
  {
    title: "Yük bilgilerini paylaş",
    text: "Nereden nereye gideceğini ve yük detaylarını belirtin.",
  },
  {
    title: "Talep yönlendirilsin",
    text: "Talebiniz ilgili yetkili işletmeye iletilir. RahaTaşı araç seçmez, taşıma yapmaz.",
  },
  {
    title: "Yetkili işletmeyle devam edin",
    text: "Taşıma koşulları ve teklif, yönlendirilen yetkili işletme üzerinden konuşulur.",
  },
];

const reasons = [
  {
    title: "Talep yönlendirme",
    text: "Ticari yük talebiniz toplanır ve ilgili yetkili işletmeye iletilir.",
  },
  {
    title: "Şehirler arası rota ağı",
    text: "81 il ve ilçeler arasında ticari yük talepleri alınır.",
  },
  {
    title: "Teklif odaklı süreç",
    text: "Yük bilgisiyle teklif talebi oluşur. Sabit tarife yayınlanmaz.",
  },
  {
    title: "İşletme yük talepleri",
    text: "Üretici, toptancı, mağaza ve e-ticaret sevkiyat talepleri sade bir formda toplanır.",
  },
  {
    title: "Komple ve parsiyel talep türleri",
    text: "Tam araç veya daha küçük ticari gönderiler ayrı belirtilir.",
  },
];

const trustItems = [
  "Talep yönlendirme",
  "Şehirler arası geniş rota ağı",
  "Teklif odaklı hızlı süreç",
  "Komple ve parsiyel talep türleri",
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
            İşletmenizin yük talebini yetkili işletmeye yönlendiren platform
          </h1>
          <p
            className="hero-stagger mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg"
            style={{ ["--d" as string]: "0.22s" }}
          >
            RahaTaşı, ticari yük taleplerini toplayan ve ilgili yetkili işletmeye yönlendiren bir platformdur. Taşıma
            hizmeti vermez; taşıma organizatörü değildir.
          </p>
          <div className="hero-stagger mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "0.3s" }}>
            <ButtonLink href="/teklif" variant="primary">
              Ücretsiz Teklif Al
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
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Hakkımızda</p>
          <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">RahaTaşı ne yapar?</h2>
          <div className="route-copy mt-6 space-y-4 text-muted">
            <p>
              RahaTaşı, ticari yük taleplerini toplayan ve ilgili yetkili işletmeye yönlendiren bir platformdur. Taşıma
              hizmeti vermez; taşıma organizatörü değildir.
            </p>
            <p>
              Üreticiler, fabrikalar, toptancılar, mağazalar, e-ticaret işletmeleri ve düzenli sevkiyat yapan firmalar
              yük bilgilerini paylaşarak komple, parsiyel veya paletli taşıma talebi bırakabilir.
            </p>
            <p>
              Amaç bireysel ev nakliyesi veya taşıma organizasyonu sunmak değil; ticari yük talebini toplayıp ilgili
              yetkili işletmeye iletmektir.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-sand">
        <SectionHeading
          title="Hangi yük talepleri alınır?"
          description="Komple, parsiyel, paletli yük ve ekipman taleplerini tek formda toplayın. RahaTaşı taşıma yapmaz."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {cargoCards.map((card) => (
            <article key={card.title} className="group card-lift overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative h-56 overflow-hidden sm:h-64">
                <CoverImage src={card.image} alt={card.alt} sizes="(max-width: 768px) 100vw, 50vw" motion="card" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-navy">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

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
        <div className="grid overflow-hidden rounded-2xl bg-white lg:grid-cols-2">
          <div className="relative min-h-[280px] lg:min-h-[460px]">
            <CoverImage
              src={ABOUT_IMAGES.vision}
              alt="Şehirler arası ticari yük nakliyesi"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Yön</p>
            <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">Vizyonumuz</h2>
            <p className="route-copy mt-4 text-muted">
              İşletmelerin ticari yük talebini karmaşık süreçlerden çıkararak ilgili yetkili işletmeye sade biçimde
              iletebildiği bir deneyim sunmak.
            </p>
            <p className="route-copy mt-4 text-muted">
              Hedefimiz, Türkiye’nin farklı noktaları arasındaki ticari sevkiyatlarda anlaşılır ve erişilebilir bir
              teklif süreci sağlamaktır.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid overflow-hidden rounded-2xl bg-sand lg:grid-cols-2">
          <div className="order-2 flex flex-col justify-center px-6 py-10 sm:px-10 lg:order-1 lg:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Yaklaşım</p>
            <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">Misyonumuz</h2>
            <p className="route-copy mt-4 text-muted">
              Her yük aynı değildir. Paletli ürün, koli, makine veya komple ticari mal; şehir içi kısa hat ile şehirler
              arası uzun hat farklı planlanır.
            </p>
            <p className="route-copy mt-4 text-muted">
              Amacımız; yükün niteliğini, miktarını, rotasını ve zamanını toplayarak talebi ilgili yetkili işletmeye
              yönlendirmektir. RahaTaşı taşıma yapmaz.
            </p>
          </div>
          <div className="relative order-1 min-h-[280px] lg:order-2 lg:min-h-[460px]">
            <CoverImage
              src={ABOUT_IMAGES.mission}
              alt="Kamyon ile ticari yük nakliyesi"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Section>

      <section className="bg-navy py-16 text-white lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Güven</p>
          <h2 className="editorial-title mt-3 text-center text-3xl sm:text-4xl">Neden {company.companyName}?</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/12 bg-white/6 p-6">
                <h3 className="font-semibold text-accent">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/80">{item.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-navy pb-16 text-white lg:pb-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Kapsam</p>
              <h2 className="editorial-title mt-3 text-3xl sm:text-4xl">Türkiye Geneli</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Türkiye’nin 81 ili ve ilçeleri arasında ticari yük ve parsiyel nakliye talebi oluşturabilirsiniz.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Nereden ve nereye göndermek istediğinizi belirtin; talebiniz ilgili yetkili işletmeye yönlendirilir.
              </p>
            </div>
            <TurkeyCoverage />
          </div>
        </Reveal>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="editorial-title text-3xl text-navy sm:text-4xl">Teklif almadan önce ne gerekir?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Talebin doğru işletmeye iletilmesi için rota, yük türü, miktar ve yükleme tarihi gibi bilgiler yeterlidir.
            Araç seçimini RahaTaşı yapmaz.
          </p>
          <ul className="mt-8 grid gap-3 text-left sm:grid-cols-2">
            {trustItems.map((item) => (
              <li key={item} className="rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-navy">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-sand">
        <div className="surface-glow rounded-2xl bg-navy px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Yük talebinizi oluşturun</p>
          <h2 className="editorial-title mx-auto mt-4 max-w-3xl text-3xl sm:text-4xl lg:text-5xl">
            Ücretsiz Teklif Alın
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            Çıkış ve varış noktanızı belirtin, yük detaylarınızı paylaşın. Talebiniz ilgili yetkili işletmeye yönlendirilir.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/teklif" variant="primary">
              Ücretsiz Teklif Al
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
