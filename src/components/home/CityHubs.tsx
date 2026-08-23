import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { Section, SectionHeading } from "@/components/ui/Section";
import { featuredCityHubs } from "@/lib/hubs";
import { getLocationMedia } from "@/lib/media";

export function CityHubs() {
  const hubs = featuredCityHubs(12);
  if (hubs.length === 0) return null;

  return (
    <Section id="sehir-rehberleri">
      <SectionHeading
        eyebrow="Şehir rehberleri"
        title="81 ilde nakliyat rehberi"
        description="Her ilin kendi şehir sayfası vardır. İlçe seçimi teklif formunda korunur; Google’a yalnızca kaliteli URL’ler açılır."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {hubs.map((hub) => {
          const media = getLocationMedia(hub.location);
          return (
            <Link
              key={hub.slug}
              href={`/${hub.slug}`}
              className="group card-lift overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <div className="relative h-32 overflow-hidden">
                <CoverImage src={media.src} alt={media.alt} sizes="(max-width: 1024px) 50vw, 25vw" motion="card" />
                <div className="card-overlay absolute inset-0 bg-gradient-to-t from-navy/70 to-navy/10" />
              </div>
              <div className="p-4">
                <p className="text-base font-semibold text-navy">{hub.location.name} Nakliyat</p>
                <p className="mt-1 text-sm text-muted">{hub.location.region}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
