import { QuoteForm } from "@/components/quote/QuoteForm";
import { QuoteRequestView } from "@/components/quote/QuoteRequestView";
import { Section } from "@/components/ui/Section";
import { homeMarketing } from "@/lib/marketing";
import { getPlace } from "@/lib/places";
import { locationSelectOptions } from "@/lib/quote";
import { brandedTitle, locationNakliyatHeading, routeNakliyatHeading } from "@/lib/seo";
import type { Metadata } from "next";

type Props = {
  searchParams: Promise<{ origin?: string; destination?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const origin = params.origin ? getPlace(params.origin.toLowerCase()) : undefined;
  const destination = params.destination ? getPlace(params.destination.toLowerCase()) : undefined;
  if (origin && destination) {
    const from = origin.name;
    const to = destination.name;
    const same = origin.id === destination.id;
    const title = brandedTitle(same ? locationNakliyatHeading(from) : routeNakliyatHeading(from, to));
    return {
      title: { absolute: title },
      description: same
        ? `${from} içinde evden eve nakliyat ve parça eşya taşıma için teklif alın.`
        : `${from} çıkışlı ${to} varışlı evden eve nakliyat ve parça eşya taşıma için teklif alın.`,
      alternates: { canonical: "/teklif" },
      robots: { index: false, follow: true },
    };
  }
  return {
    title: brandedTitle("Nakliyat Fiyatı Alın"),
    description:
      "Nereden, nereye, ev tipi ve kat bilgisiyle ücretsiz fiyat teklifi alın. Şehir içi ve şehirler arası evden eve nakliyat talebi bırakabilirsiniz.",
    alternates: { canonical: "/teklif" },
    robots: { index: true, follow: true },
  };
}

export default async function QuotePage({ searchParams }: Props) {
  const params = await searchParams;
  const options = locationSelectOptions();
  const origin = params.origin ? getPlace(params.origin.toLowerCase()) : undefined;
  const destination = params.destination ? getPlace(params.destination.toLowerCase()) : undefined;

  if (origin && destination) {
    return <QuoteRequestView origin={origin} destination={destination} options={options} />;
  }

  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">{homeMarketing.formTitle}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{homeMarketing.formLead}</p>
        <div className="mt-10">
          <QuoteForm options={options} defaultFrom={origin?.id} defaultTo={destination?.id} />
        </div>
      </div>
    </Section>
  );
}