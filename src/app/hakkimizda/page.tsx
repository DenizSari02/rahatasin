import { AboutPageView } from "@/components/about/AboutPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutJsonLdGraph } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";

const title = "Hakkımızda | RahaTaşı";
const description =
  "RahaTaşı, ticari yük sahiplerinin nakliye ihtiyaçlarını hızlı ve pratik şekilde çözüme ulaştırmayı amaçlayan bir nakliye platformudur.";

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
