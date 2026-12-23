import { PageMeta } from "@/components/seo/PageMeta";
import { HeroSection } from "@/components/home/hero-section";
import { FeatureStrip } from "@/components/home/feature-strip";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedPrintCards } from "@/components/home/FeaturedPrintCards";
import { ProcessSection } from "@/components/home/process-section";
import { FeaturedServices } from "@/components/home/featured-services";
import { CtaBanner } from "@/components/home/cta-banner";

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Idea Print Australia",
  description:
    "Commercial printing services in Australia. Business cards, flyers, banners, stickers, packaging, and stationery with vivid CMYK offset & digital printing.",
  telephone: "(713) 555-0192",
  email: "quotes@ideaprint.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Level 4, 120 Design District",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "2000",
    addressCountry: "US",
  },
};

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Idea Print — Commercial & Creative Printing Services Australia"
        description="Australia's premier commercial printing services. Business cards, flyers, banners, stickers, packaging, and stationery with vivid CMYK offset & digital printing."
        canonicalPath="/"
        jsonLd={HOME_JSON_LD}
      />
      <HeroSection />
      <FeatureStrip />
      <CategoryGrid />
      <FeaturedPrintCards />
      <ProcessSection />
      <FeaturedServices />
      <CtaBanner />
    </>
  );
}
