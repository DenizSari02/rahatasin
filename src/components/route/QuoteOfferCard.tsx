import { ButtonLink } from "@/components/ui/Section";
import type { RouteMarketing } from "@/lib/marketing";

export function QuoteOfferCard({ marketing }: { marketing: RouteMarketing }) {
  return (
    <article className="rounded-xl border border-accent/30 bg-white p-6 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">Yükünüze özel nakliye teklifi</p>
      <h3 className="mt-3 text-xl font-bold text-navy sm:text-2xl">{marketing.offerTitle}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{marketing.offerText}</p>
      <div className="mt-5">
        <ButtonLink href="#teklif-kart" variant="primary">
          {marketing.offerCta}
        </ButtonLink>
      </div>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {marketing.trustChips.map((item) => (
          <li key={item} className="text-xs font-medium text-navy">
            ✓ {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
