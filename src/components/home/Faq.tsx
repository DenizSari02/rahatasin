import { Section, SectionHeading } from "@/components/ui/Section";
import { FaqList } from "@/components/ui/FaqList";
import type { FaqItem } from "@/lib/content";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Section id="sss" className="bg-sand">
      <SectionHeading eyebrow="SSS" title="Sık sorulan sorular" />
      <FaqList items={items} className="mx-auto max-w-3xl rounded-2xl" />
    </Section>
  );
}
