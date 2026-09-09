import { Reveal } from "@/components/motion/Reveal";

const items = [
  { title: "Ücretsiz talep iletin", text: "Rotanızı ve yük bilginizi paylaşın; talep yetkili işletmeye yönlendirilir." },
  { title: "Teklif odaklı süreç", text: "Form veya WhatsApp ile aynı gün dönüş hedeflenir." },
  { title: "Yük bilgisi yeterlidir", text: "Kamyonet veya kamyon tercihi formda belirtilebilir; seçimi RahaTaşı yapmaz." },
  { title: "Türkiye geneli ticari talep", text: "Şehir içi ve şehirler arası yük talepleri alınır." },
];

export function FeatureBar() {
  return (
    <section className="border-b border-navy/10 bg-white">
      <Reveal stagger className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((item) => (
          <div key={item.title} className="flex gap-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
            <div>
              <p className="text-sm font-semibold text-navy">{item.title}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
