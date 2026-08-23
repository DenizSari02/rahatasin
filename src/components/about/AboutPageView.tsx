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
    title: "Evden eve nakliyat",
    text: "Şehir içi ve şehirler arası taşınmalarda evinizin eşyası ihtiyacınıza uygun araçla planlanır.",
    image: ABOUT_IMAGES.household,
    alt: "Ev eşyalarının kamyona yüklenmesi",
  },
  {
    title: "Parça eşya taşıma",
    text: "Birkaç parça mobilya, koli veya oda ölçeğinde eşya taşıma talepleri için kamyonet ve kamyon seçenekleri.",
    image: ABOUT_IMAGES.partial,
    alt: "Parça eşya taşıma",
  },
  {
    title: "Öğrenci eşyası",
    text: "Yurt, ev ve şehir değişiminde öğrenci eşyası taşıma. Hacme göre kamyonet öne çıkar.",
    image: ABOUT_IMAGES.fullLoad,
    alt: "Öğrenci eşyası taşıma",
  },
  {
    title: "İlçeden ilçeye taşınma",
    text: "Aynı il içinde veya iller arasında ilçeden ilçeye evden eve nakliyat talepleri alınır.",
    image: ABOUT_IMAGES.commercial,
    alt: "İlçeler arası evden eve nakliyat",
  },
  {
    title: "Ofis taşıma",
    text: "Ofis ve iş yeri eşyası taşıma hizmetimiz de vardır. Montaj veya paketleme vaat edilmez; ihtiyacınız formda sorulur.",
    image: ABOUT_IMAGES.household,
    alt: "Ofis eşyası taşıma",
  },
  {
    title: "Kamyon / kamyonet",
    text: "Eşya hacmine ve teslim adresine göre kamyon veya kamyonet seçenekleri değerlendirilir.",
    image: ABOUT_IMAGES.mission,
    alt: "Kamyon ve kamyonet ile evden eve nakliyat",
  },
];

const steps = [
  {
    title: "Rota",
    text: "Eşyanızın nereden alınacağını ve nereye taşınacağını belirtin. Şehir içi de seçilebilir.",
  },
  {
    title: "Ev bilgisi",
    text: "Ev tipi, kat, asansör ve taşınma tarihini paylaşın. Paketleme veya dış cephe asansörü ihtiyacı varsa belirtin.",
  },
  {
    title: "Araç seçeneği",
    text: "Kamyon veya kamyonet ihtiyacı eşya hacmine ve adrese göre değerlendirilir.",
  },
  {
    title: "Teklif",
    text: "Size özel fiyat teklifi hazırlanır. Sabit tarife yayınlanmaz.",
  },
  {
    title: "Taşınma",
    text: "Anlaşılan plana göre eşya çıkış adresinden varış adresine taşınır.",
  },
];

const reasons = [
  {
    title: "Türkiye geneli taşınma",
    text: "81 il ve ilçeler arasında şehir içi, ilçeden ilçeye ve şehirler arası evden eve nakliyat.",
  },
  {
    title: "Eşyanıza uygun araç",
    text: "Hacme ve teslim adresine göre kamyon veya kamyonet değerlendirilir.",
  },
  {
    title: "Evden eve ve parça eşya",
    text: "Tüm ev taşınması veya birkaç parça / öğrenci eşyası ayrı planlanır.",
  },
  {
    title: "Size özel fiyat",
    text: "Rota, eşya hacmi ve araç ihtiyacına göre teklif alınır. Sabit tarife yayınlanmaz.",
  },
  {
    title: "Telefon / WhatsApp",
    text: "Teklif sonrası telefon veya WhatsApp üzerinden süreç netleştirilir.",
  },
];

const trustItems = [
  "Rota bazlı değerlendirme",
  "Eşyanıza uygun araç seçenekleri",
  "Taşınma öncesi fiyat talebi",
  "Telefon ve WhatsApp iletişimi",
];

const aboutWhatsappMessage =
  "Merhaba, evden eve nakliyat için fiyat teklifi almak istiyorum.";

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
            alt="Şehirler arası evden eve nakliyat"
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
            RahaTaşın
          </p>
          <h1
            className="hero-stagger max-w-4xl text-[2.15rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ ["--d" as string]: "0.14s" }}
          >
            Evinizi veya Eşyalarınızı Taşıyoruz
          </h1>
          <p
            className="hero-stagger mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg"
            style={{ ["--d" as string]: "0.22s" }}
          >
            Şehir içi ve şehirler arası evden eve nakliyatta, parça eşya ve öğrenci eşyası için ihtiyacınıza uygun
            araç seçenekleriyle yanınızdayız.
          </p>
          <div className="hero-stagger mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "0.3s" }}>
            <ButtonLink href="/teklif" variant="primary">
              Nakliye Fiyatı Al
            </ButtonLink>
            {whatsapp ? (
              <TrackedCta
                href={whatsapp}
                event="whatsapp_click"
                className="btn-premium inline-flex items-center justify-center rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
                external
              >
                WhatsApp’tan Ulaş
              </TrackedCta>
            ) : null}
          </div>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Biz kimiz</p>
          <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">RahaTaşın’ı Tanıyın</h2>
          <div className="route-copy mt-6 space-y-4 text-muted">
            <p>
              RahaTaşın, evini veya eşyalarını taşımak isteyen bireysel müşteriler için şehir içi ve şehirler
              arası evden eve nakliyat sunmak üzere kurulmuş bir nakliye markasıdır.
            </p>
            <p>
              İster tüm evinizi, ister birkaç parça eşyanızı, ister öğrenci eşyanızı başka bir ilçeye veya şehre
              taşımak isteyin; eşyanıza ve rotanıza uygun araç seçeneklerini belirlemeyi hedefliyoruz.
            </p>
            <p>
              İzmir’den İstanbul’a, aynı il içinde ilçeden ilçeye veya Türkiye’nin farklı iki noktası arasında
              taşınma ihtiyacınız olduğunda rota ve eşya bilgilerinizi bize iletebilirsiniz.
            </p>
            <p>
              Evden eve ve parça eşya taşıma seçenekleriyle kamyon, kamyonet ve eşyanızın niteliğine uygun araç
              alternatiflerini değerlendiriyoruz. Ofis taşıma hizmetimiz de vardır.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-sand">
        <SectionHeading
          title="Ne Taşıyoruz?"
          description="Evden eve nakliyat, parça eşya, öğrenci eşyası ve ihtiyaç halinde ofis taşıma için rota ve araç seçeneklerini değerlendiriyoruz."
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
        <SectionHeading title="Taşıma Süreci Nasıl İşliyor?" />
        <ol className="about-timeline grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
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
              alt="Şehirler arası evden eve nakliyat için taşıma aracı"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Yön</p>
            <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">Vizyonumuz</h2>
            <p className="route-copy mt-4 text-muted">
              Şehirler arası nakliye ihtiyacını karmaşık telefon görüşmeleri ve belirsiz süreçlerden çıkararak,
              müşterinin rotasını ve eşyasını kolayca belirtebildiği, hızlı şekilde taşınma seçeneğine ulaşabildiği
              modern bir nakliyat deneyimine dönüştürmek.
            </p>
            <p className="route-copy mt-4 text-muted">
              Hedefimiz, Türkiye’nin farklı noktaları arasındaki evden eve taşınma ihtiyaçlarında erişilebilir, anlaşılır ve
              güvenilir bir nakliyat deneyimi sunmaktır.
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
              Her taşınmanın aynı olmadığını biliyoruz. Birkaç parça eşya ile tüm evin, şehir içi kısa bir rota ile
              şehirler arası uzun bir hattın ihtiyaçları birbirinden farklıdır.
            </p>
            <p className="route-copy mt-4 text-muted">
              Bu nedenle amacımız; eşyanın niteliğini, hacmini, rotasını ve taşıma zamanını değerlendirerek
              müşteriye ihtiyacına uygun taşıma seçenekleri sunmak ve süreci mümkün olduğunca kolay hale
              getirmektir.
            </p>
          </div>
          <div className="relative order-1 min-h-[280px] lg:order-2 lg:min-h-[460px]">
            <CoverImage
              src={ABOUT_IMAGES.mission}
              alt="Yeni eve taşınmada kamyonet ile ev eşyası"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Section>

      <section className="bg-navy py-16 text-white lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Güven</p>
          <h2 className="editorial-title mt-3 text-center text-3xl sm:text-4xl">Neden RahaTaşın?</h2>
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
              <h2 className="editorial-title mt-3 text-3xl sm:text-4xl">Şehirden Şehre, Rotanıza Özel</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Türkiye’nin 81 ili ve ilçeleri arasında evden eve nakliyat ve parça eşya talebi oluşturabilirsiniz.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Nereden ve nereye taşıma yapmak istediğinizi belirtin; rotanıza uygun seçenekleri değerlendirelim.
              </p>
            </div>
            <TurkeyCoverage />
          </div>
        </Reveal>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="editorial-title text-3xl text-navy sm:text-4xl">Taşıma Başlamadan Önce Ne Olacağını Bilin</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Nakliye kararında yalnızca fiyat değil, doğru araç ve doğru taşıma planı da önemlidir. Bu nedenle teklif
            talebinde rota, ev tipi, kat ve taşınma tarihi gibi bilgileri alarak ihtiyacı daha doğru
            değerlendirmeyi amaçlıyoruz.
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
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Taşıma talebinizi oluşturun
          </p>
          <h2 className="editorial-title mx-auto mt-4 max-w-3xl text-3xl sm:text-4xl lg:text-5xl">
            Eşyanızı Nereye Taşımak İstiyorsunuz?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            Çıkış ve varış noktanızı belirtin, taşıma detaylarınızı paylaşın ve rotanıza özel fiyat teklifinizi
            isteyin.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/teklif" variant="primary">
              Nakliye Fiyatı Al
            </ButtonLink>
            {whatsapp ? (
              <TrackedCta
                href={whatsapp}
                event="whatsapp_click"
                className="btn-premium inline-flex items-center justify-center rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
                external
              >
                WhatsApp’tan Fiyat Sor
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
