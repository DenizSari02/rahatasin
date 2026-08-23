import { homeMarketing } from "@/lib/marketing";
import { ButtonLink, Section } from "@/components/ui/Section";

export function HomeQuoteBand() {
  return (
    <Section className="bg-sand">
      <div className="rounded-xl border border-navy/10 bg-white px-6 py-10 text-center shadow-sm sm:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">Size özel fiyat teklifi</p>
        <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">{homeMarketing.bandTitle}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted">{homeMarketing.bandText}</p>
        <div className="mt-6">
          <ButtonLink href="#teklif" variant="primary">
            {homeMarketing.bandCta}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
