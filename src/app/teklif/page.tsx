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
        ? `${from} içinde ticari yük talebinizi iletin; ilgili yetkili işletmeye yönlendirilir.`
        : `${from} çıkışlı ${to} varışlı ticari yük talebinizi iletin; ilgili yetkili işletmeye yönlendirilir.`,
      alternates: { canonical: "/teklif" },
      robots: { index: false, follow: true },
    };
  }
  return {
    title: brandedTitle("Nakliye Teklifi Alın"),
    description:
      "Nereden, nereye ve yük bilgilerinizle ticari yük talebi bırakın. RahaTaşı taşıma yapmaz; ilgili yetkili işletmeye yönlendirir.",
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