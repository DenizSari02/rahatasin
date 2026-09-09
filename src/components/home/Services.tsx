import { CoverImage } from "@/components/ui/CoverImage";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SERVICE_IMAGES } from "@/lib/media";

const services = [
  {
    title: "Komple Yük Taşıma",
    text: "Aracın tamamını kullanacak yükleriniz için.",
    image: SERVICE_IMAGES.komple,
    alt: "Komple ticari yük nakliyesi",
  },
  {
    title: "Parsiyel Yük Taşıma",
    text: "Aracın tamamını doldurmayan yükleriniz için.",
    image: SERVICE_IMAGES.parsiyel,
    alt: "Parsiyel ticari yük taşıma",
  },
  {
    title: "Paletli Yük Taşıma",
    text: "Paletli ürün, hammadde ve ticari malzemeler için.",
    image: SERVICE_IMAGES.vehicles,
    alt: "Paletli ticari yük ve kamyon",
  },
  {
    title: "Makine ve Ekipman Taşıma",
    text: "Makine, ekipman ve işletme malzemeleriniz için.",
    image: SERVICE_IMAGES.intercity,
    alt: "Makine ve ekipman nakliyesi",
  },
  {
    title: "Ticari Ürün Taşıma",
    text: "Ürün, koli ve işletme sevkiyatlarınız için.",
    image: SERVICE_IMAGES.komple,
    alt: "Ticari ürün sevkiyatı",
  },
  {
    title: "Kamyon / Kamyonet Nakliye",
    text: "Yükün hacmine göre kamyonet, kamyon veya tır seçenekleri.",
    image: SERVICE_IMAGES.vehicles,
    alt: "Kamyon ve kamyonet nakliye",
  },
];

export function Services() {
  return (
    <Section id="hizmetler">
      <SectionHeading
        eyebrow="Hizmetler"
        title="Ticari yük nakliye seçenekleri"
        description="Paletten komple araçlık yüke kadar farklı ticari yükleriniz için teklif isteyebilirsiniz."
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
