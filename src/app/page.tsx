import { CampaignBanner } from "@/components/campaign/CampaignBanner";
import { Faq } from "@/components/home/Faq";
import { FeatureBar } from "@/components/home/FeatureBar";
import { Hero } from "@/components/home/Hero";
import { HomeQuoteBand } from "@/components/home/HomeQuoteBand";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CityHubs } from "@/components/home/CityHubs";
import { PopularRoutes } from "@/components/home/PopularRoutes";
import { Services } from "@/components/home/Services";
import { WhyUs } from "@/components/home/WhyUs";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { homeFaqs } from "@/lib/content";
import { homeBreadcrumbJsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { homeMarketing } from "@/lib/marketing";
import { getAllRoutes } from "@/lib/routes";
import { locationSelectOptions } from "@/lib/quote";
import { homeMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = homeMetadata();

export default function HomePage() {
  const options = locationSelectOptions();
  const catalogSlugs = getAllRoutes().map((route) => route.slug);

  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={homeBreadcrumbJsonLd()} />
      <Hero options={options} catalogSlugs={catalogSlugs} />
      <CampaignBanner routeSlug="home" />
      <FeatureBar />
      <Services />
      <PopularRoutes />
      <CityHubs />
      <WhyUs />
      <HowItWorks />
      <HomeQuoteBand />
      <Section id="teklif">
        <div className="mx-auto max-w-3xl">
          <QuoteForm options={options} heading={homeMarketing.formTitle} lead={homeMarketing.formLead} />
        </div>
      </Section>
      <Faq items={homeFaqs} />
    </>
  );
}
