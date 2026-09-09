import { CoverImage } from "@/components/ui/CoverImage";
import { Reveal } from "@/components/motion/Reveal";
import { company } from "@/lib/company";
import { WHY_US_IMAGE } from "@/lib/media";

const items = [
  {
    title: "Talep yönlendirme",
    text: "Ticari yük talebiniz toplanır ve ilgili yetkili işletmeye iletilir.",
  },
  {
    title: "Şehirler arası geniş rota ağı",
    text: "81 il ve ilçeler arasında ticari yük talepleri alınır.",
  },
  {
    title: "Teklif odaklı hızlı süreç",
    text: "Yük bilgilerinizi iletin; taşıma koşullarını yetkili işletme değerlendirir.",
  },
  {
    title: "Komple ve parsiyel talep türleri",
    text: "Tam araç veya daha küçük ticari gönderiler ayrı belirtilir.",
  },
];

export function WhyUs() {
  return (
    <section id="neden-biz" className="relative overflow-hidden py-20 text-white">
      <CoverImage
        src={WHY_US_IMAGE}
        alt="Ticari yükleme ve lojistik operasyon"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/82 via-navy/62 to-navy/45" />
      <Reveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-accent">Neden biz</p>
        <h2 className="mt-3 text-center text-3xl font-bold">Neden {company.companyName}?</h2>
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
