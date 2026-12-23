import { PageMeta } from "@/components/seo/PageMeta";
import { HeroSection } from "@/components/home/hero-section";
import { FeatureStrip } from "@/components/home/feature-strip";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedPrintCards } from "@/components/home/FeaturedPrintCards";
import { ProcessSection } from "@/components/home/process-section";
import { FeaturedServices } from "@/components/home/featured-services";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { CtaBanner } from "@/components/home/cta-banner";

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Idea Print Australia",
  description:
    "Commercial printing services in Australia. Business cards, flyers, banners, stickers, packaging, and stationery with vivid CMYK offset & digital printing.",
  telephone: "1300 000 892",
  email: "quotes@ideaprint.com.au",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Level 4, 120 Design District",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    postalCode: "2000",
    addressCountry: "AU",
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
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
