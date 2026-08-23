import { AboutPageView } from "@/components/about/AboutPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutJsonLdGraph } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";

const title = "Hakkımızda | RahaTaşın";
const description =
  "RahaTaşın'ı tanıyın. Şehir içi ve şehirler arası evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/hakkimizda" },
  openGraph: {
    title,
    description,
    url: absoluteUrl("/hakkimizda"),
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLdGraph()} />
      <AboutPageView />
    </>
  );
}
