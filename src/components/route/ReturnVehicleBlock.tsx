import { RouteSpine } from "@/components/route/RouteSpine";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import { ButtonLink } from "@/components/ui/Section";
import { hasWhatsapp } from "@/lib/company";
import type { RouteMarketing } from "@/lib/marketing";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = {
  from: string;
  to: string;
  marketing: RouteMarketing;
  whatsappMessage: string;
  analytics: { origin: string; destination: string; routeSlug: string };
};

export function ReturnVehicleBlock({ from, to, marketing, whatsappMessage, analytics }: Props) {
  const whatsapp = hasWhatsapp() ? whatsappUrl(whatsappMessage) : "";

  return (
    <div className="surface-grid surface-glow relative overflow-hidden text-white">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Dönüş hattı</p>
      <h2 className="editorial-title mt-3 max-w-3xl text-3xl sm:text-4xl">{marketing.returnTitle}</h2>
      <p className="route-copy mt-4 text-white/80">{marketing.returnText}</p>
      <div className="mt-8 max-w-xl rounded-xl border border-white/10 bg-white/5 px-4 py-5">
        <RouteSpine from={from} to={to} tone="light" />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="#teklif-kart" variant="primary">
          {marketing.returnCta}
        </ButtonLink>
        {whatsapp ? (
          <TrackedCta
            href={whatsapp}
            event="whatsapp_click"
            params={analytics}
            className="btn-premium inline-flex rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white"
            external
          >
            WhatsApp’tan Fiyat Sor
          </TrackedCta>
        ) : null}
      </div>
    </div>
  );
}
