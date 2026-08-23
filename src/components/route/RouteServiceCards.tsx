import { CoverImage } from "@/components/ui/CoverImage";
import { SERVICE_IMAGES } from "@/lib/media";
import type { RouteContent } from "@/lib/content";
import type { RouteRecord } from "@/lib/routes";

export function RouteServiceCards({ route, content }: { route: RouteRecord; content: RouteContent }) {
  const items = [
    {
      title: "Evden eve",
      text: content.komple,
      image: SERVICE_IMAGES.komple,
      alt: `${route.from.name} ${route.to.name} evden eve nakliyat`,
    },
    {
      title: "Parça eşya",
      text: content.parsiyel,
      image: SERVICE_IMAGES.parsiyel,
      alt: `${route.from.name} ${route.to.name} parça eşya taşıma`,
    },
    {
      title: "Kamyon",
      text: content.truckCopy,
      image: SERVICE_IMAGES.vehicles,
      alt: `${route.from.name} ${route.to.name} kamyon ile evden eve nakliyat`,
    },
    {
      title: "Kamyonet",
      text: content.vanCopy,
      image: SERVICE_IMAGES.intercity,
      alt: `${route.from.name} ${route.to.name} kamyonet ile parça eşya`,
    },
    {
      title: "Şehirler arası evden eve",
      text: content.intercityCopy,
      image: SERVICE_IMAGES.komple,
      alt: `${route.from.name} ${route.to.name} şehirler arası evden eve nakliyat`,
    },
  ];

  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="group card-lift overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="relative h-48 overflow-hidden">
            <CoverImage src={item.image} alt={item.alt} sizes="(max-width: 1024px) 100vw, 33vw" motion="card" />
            <div className="card-overlay absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <span className="btn-arrow text-accent" aria-hidden="true">
                →
              </span>
            </div>
          </div>
          <p className="route-copy p-5 text-sm text-muted">{item.text}</p>
        </article>
      ))}
    </div>
  );
}
