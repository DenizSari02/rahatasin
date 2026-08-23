import { ButtonLink } from "@/components/ui/Section";
import { getActiveCampaign } from "@/lib/campaign";

type Props = {
  routeSlug?: string | "home";
};

export function CampaignBanner({ routeSlug }: Props) {
  const campaign = getActiveCampaign(routeSlug);
  if (!campaign) return null;

  return (
    <aside className="border-y border-accent/25 bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">{campaign.badge}</p>
          <p className="mt-1 text-base font-semibold">{campaign.title}</p>
          <p className="mt-1 text-sm leading-7 text-white/75">{campaign.description}</p>
        </div>
        <ButtonLink href={campaign.ctaHref} variant="primary" className="shrink-0">
          {campaign.ctaText}
        </ButtonLink>
      </div>
    </aside>
  );
}
