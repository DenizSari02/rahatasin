import { Section, SectionHeading } from "@/components/ui/Section";

const steps = [
  {
    title: "Yük Bilgilerini Paylaş",
    text: "Nereden nereye gideceğini ve yük detaylarını belirt.",
  },
  {
    title: "Talep Yönlendirilsin",
    text: "Talebiniz ilgili yetkili işletmeye iletilir. RahaTaşı araç seçmez, taşıma yapmaz.",
  },
  {
    title: "Yetkili İşletmeyle Devam Edin",
    text: "Taşıma koşulları ve teklif, yönlendirilen yetkili işletme üzerinden konuşulur.",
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
