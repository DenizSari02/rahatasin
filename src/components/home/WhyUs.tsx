import { CoverImage } from "@/components/ui/CoverImage";
import { Reveal } from "@/components/motion/Reveal";
import { WHY_US_IMAGE } from "@/lib/media";

const items = [
  {
    title: "Hızlı Fiyat Teklifi",
    text: "Taşınma detaylarınızı iletin, uygun araç seçenekleri için hızlıca fiyat talebi oluşturun.",
  },
  {
    title: "Uygun Araç Seçenekleri",
    text: "Eşya hacmine göre kamyon ve kamyonet alternatiflerini değerlendirin.",
  },
  {
    title: "Evden Eve & Parça Eşya",
    text: "Tüm ev taşınması veya birkaç parça / öğrenci eşyası için ayrı planlanır.",
  },
  {
    title: "Şehir İçi ve Şehirler Arası",
    text: "Aynı il içinde, ilçeler arasında veya iller arasında evden eve nakliyat talebi alınır.",
  },
];

export function WhyUs() {
  return (
    <section id="neden-biz" className="relative overflow-hidden py-20 text-white">
      <CoverImage
        src={WHY_US_IMAGE}
        alt="Kolilenmiş ev eşyası ve yeni eve taşınma"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/82 via-navy/62 to-navy/45" />
      <Reveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-accent">Neden biz</p>
        <h2 className="mt-3 text-center text-3xl font-bold">Neden RahaTaşın?</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article key={item.title} className="rounded-xl border border-white/15 bg-white/8 p-5 backdrop-blur-sm">
              <h3 className="font-semibold text-accent">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/80">{item.text}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
