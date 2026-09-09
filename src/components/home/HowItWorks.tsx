import { Section, SectionHeading } from "@/components/ui/Section";

const steps = [
  {
    title: "Yük bilgilerinizi girin",
    text: "Nereden alınacak, nereye gidecek? Yük türü, miktarı ve yükleme tarihini paylaşın.",
  },
  {
    title: "Talebinizi gönderin",
    text: "Yük ve rota bilgilerinizi göndererek nakliye teklifinizi isteyin.",
  },
  {
    title: "Teklifi görüşelim",
    text: "Fiyat, araç ve taşıma detayları için sizinle iletişime geçelim.",
  },
];

export function HowItWorks() {
  return (
    <Section id="nasil-calisir">
      <SectionHeading eyebrow="Süreç" title="Nasıl çalışır" />
      <ol className="grid gap-4 sm:grid-cols-3">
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
