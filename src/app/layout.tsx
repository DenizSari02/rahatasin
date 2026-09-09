import type { Metadata } from "next";
import { GoogleTags } from "@/components/analytics/GoogleTags";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { company, siteConfig } from "@/lib/company";
import { verificationMetadata } from "@/lib/env";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: "%s",
  },
  description: siteConfig.defaultDescription,
  ...verificationMetadata(),
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    siteName: company.companyName,
    locale: siteConfig.locale,
    type: "website",
    url: siteConfig.url,
    images: [{ url: "/images/fallback-truck.webp", alt: "Ticari yük nakliyesi", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
      images: ["/images/fallback-truck.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} pb-28 font-sans antialiased md:pb-0`}>
        <GoogleTags />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
