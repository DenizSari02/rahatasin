import { Reveal } from "@/components/motion/Reveal";

const items = [
  { title: "Yük bilgilerinizi paylaşın", text: "Nereden alınacak, nereye gidecek? Yük detaylarını gönderin." },
  { title: "Nakliye teklifi alın", text: "Yük bilgilerinizi gönderin, fiyat ve taşıma detayları için sizinle iletişime geçelim." },
  { title: "Yüke uygun araç", text: "Kamyonet, kamyon veya tır ihtiyacı yükünüze göre belirlenir." },
  { title: "Türkiye geneli nakliye", text: "Şehir içi ve şehirler arası yükleriniz için teklif isteyebilirsiniz." },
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
