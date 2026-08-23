import type { MetadataRoute } from "next";
import { company, siteConfig } from "@/lib/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.companyName,
    short_name: "RahaTaşın",
    description: siteConfig.defaultDescription,
    start_url: "/",
    display: "browser",
    background_color: "#0b1f3a",
    theme_color: "#0b1f3a",
    lang: "tr",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
