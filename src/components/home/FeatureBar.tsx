import { Reveal } from "@/components/motion/Reveal";

const items = [
  { title: "Ücretsiz fiyat teklifi", text: "Rotanızı ve eşya bilginizi iletin, size özel teklif talebi oluşturalım." },
  { title: "Hızlı fiyat al", text: "Form veya WhatsApp ile aynı gün dönüş hedeflenir." },
  { title: "Uygun araç seçenekleri", text: "Kamyonet ve kamyon ev eşyanıza göre değerlendirilir." },
  { title: "Türkiye geneli taşınma", text: "Şehir içi ve şehirler arası evden eve nakliyat talepleri alınır." },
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
