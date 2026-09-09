import { CoverImage } from "@/components/ui/CoverImage";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SERVICE_IMAGES } from "@/lib/media";

const services = [
  {
    title: "Komple yük taşıma",
    text: "Bir işletmenin yükünün uygun araçla tek sevkiyat olarak taşınması talebi.",
    image: SERVICE_IMAGES.komple,
    alt: "Komple ticari yük nakliyesi",
  },
  {
    title: "Parsiyel yük taşıma",
    text: "Tam araç gerektirmeyen ticari yükler için parsiyel taşıma talebi.",
    image: SERVICE_IMAGES.parsiyel,
    alt: "Parsiyel ticari yük taşıma",
  },
  {
    title: "Paletli yük taşıma",
    text: "Paletli ticari ürün ve malzemeler için şehir içi / şehirler arası talep.",
    image: SERVICE_IMAGES.vehicles,
    alt: "Paletli ticari yük ve kamyon",
  },
  {
    title: "Makine ve ekipman taşıma",
    text: "İşletme ekipmanları, makineler ve ticari ekipmanlar için nakliye talebi.",
    image: SERVICE_IMAGES.intercity,
    alt: "Makine ve ekipman nakliyesi",
  },
  {
    title: "Ticari ürün taşıma",
    text: "Üretici, toptancı, mağaza ve diğer işletmelerin ürün sevkiyat talepleri.",
    image: SERVICE_IMAGES.komple,
    alt: "Ticari ürün sevkiyatı",
  },
  {
    title: "Kamyon / kamyonet bilgisi",
    text: "Formda araç tercihi belirtilebilir. Kesin araç tipi yetkili işletme tarafından değerlendirilir.",
    image: SERVICE_IMAGES.vehicles,
    alt: "Kamyon ve kamyonet nakliye",
  },
];

export function Services() {
  return (
    <Section id="hizmetler">
      <SectionHeading
        eyebrow="Talep türleri"
        title="Hangi ticari yük talepleri alınır?"
        description="Komple, parsiyel ve paletli yük bilgilerinizi paylaşın. RahaTaşı taşıma yapmaz; talebi ilgili yetkili işletmeye yönlendirir."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((item) => (
          <article
            key={item.title}
            className="group card-lift overflow-hidden rounded-xl bg-navy shadow-[0_10px_30px_rgba(11,31,58,0.08)]"
          >
            <div className="relative h-52 overflow-hidden sm:h-60">
              <CoverImage src={item.image} alt={item.alt} sizes="(max-width: 768px) 100vw, 50vw" motion="card" />
              <div className="card-overlay absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
              <h3 className="absolute bottom-4 left-5 text-lg font-semibold text-white">{item.title}</h3>
            </div>
            <p className="bg-white px-5 py-4 text-sm leading-6 text-muted">{item.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
