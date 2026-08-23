import { CoverImage } from "@/components/ui/CoverImage";
import { ButtonLink } from "@/components/ui/Section";
import type { LocationMedia } from "@/lib/media";

type Props = {
  title: string;
  lead: string;
  ctaHref: string;
  ctaLabel: string;
  media: LocationMedia;
  reverse?: boolean;
};

export function DestinationSplit({ title, lead, ctaHref, ctaLabel, media, reverse = false }: Props) {
  const image = (
    <div className="relative min-h-[280px] lg:min-h-[440px]">
      <CoverImage
        src={media.src}
        alt={media.alt}
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-[center_28%]"
      />
    </div>
  );

  const copy = (
    <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Teslim ve rota</p>
      <h2 className="editorial-title mt-3 text-3xl text-navy sm:text-4xl">{title}</h2>
      <p className="route-copy mt-4 text-muted">{lead}</p>
      <div className="mt-8">
        <ButtonLink href={ctaHref} variant="primary">
          {ctaLabel}
        </ButtonLink>
      </div>
    </div>
  );

  return (
    <div className="grid items-stretch overflow-hidden rounded-2xl bg-sand lg:grid-cols-2">
      {reverse ? (
        <>
          {copy}
          {image}
        </>
      ) : (
        <>
          {image}
          {copy}
        </>
      )}
    </div>
  );
}
