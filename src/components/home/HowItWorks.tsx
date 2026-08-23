import { Section, SectionHeading } from "@/components/ui/Section";

const steps = [
  { title: "Rotayı seçin", text: "Nereden / nereye ile il, ilçe veya şehir içi taşınma seçin." },
  { title: "Evi anlatın", text: "Ev tipi, kat, asansör ve taşınma tarihini form veya WhatsApp ile gönderin." },
  { title: "Teklifinizi alın", text: "Size uygun araç ve fiyat seçenekleriyle teklif talebi oluşturulur." },
  { title: "Taşının", text: "Çıkış adresinden yeni eve eşyanız planlanan araçla taşınır." },
];

export function HowItWorks() {
  return (
    <Section id="nasil-calisir">
      <SectionHeading eyebrow="Süreç" title="Nasıl çalışır" />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-navy/10 p-5">
            <span className="text-xs font-bold text-accent">0{index + 1}</span>
            <h3 className="mt-2 font-semibold text-navy">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
