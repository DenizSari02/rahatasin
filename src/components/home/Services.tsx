import { CoverImage } from "@/components/ui/CoverImage";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SERVICE_IMAGES } from "@/lib/media";

const services = [
  {
    title: "Evden eve nakliyat",
    text: "Şehir içi ve şehirler arası taşınmalarda evinizin eşyası ihtiyacınıza uygun araçla planlanır.",
    image: SERVICE_IMAGES.komple,
    alt: "Kolilenmiş ev eşyası ile evden eve nakliyat",
  },
  {
    title: "Parça eşya taşıma",
    text: "Birkaç parça mobilya, koli veya oda ölçeğinde eşya taşıma talepleriniz için kamyonet ve kamyon seçenekleri.",
    image: SERVICE_IMAGES.parsiyel,
    alt: "Parça ev eşyası ve kolilerin taşınması",
  },
  {
    title: "Öğrenci eşyası",
    text: "Yurt, ev ve şehir değişiminde öğrenci eşyası taşıma. Hacme göre kamyonet öne çıkar.",
    image: SERVICE_IMAGES.vehicles,
    alt: "Öğrenci eşyası ve taşıma aracı",
  },
  {
    title: "İlçe ve şehirler arası",
    text: "İlçeden ilçeye, ilden ilçeye ve iller arasında evden eve nakliyat. 81 il ve ilçeler seçicide yer alır.",
    image: SERVICE_IMAGES.intercity,
    alt: "Şehirler arası evden eve nakliyat aracı",
  },
];

export function Services() {
  return (
    <Section id="hizmetler">
      <SectionHeading
        eyebrow="Hizmetler"
        title="Evden eve, parça eşya ve öğrenci eşyası"
        description="Bireysel taşınma ihtiyaçlarınıza göre şehir içi ve şehirler arası nakliyat planlanır. Ofis taşıma hizmetimiz de vardır."
      />
      <div className="grid gap-5 sm:grid-cols-2">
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
