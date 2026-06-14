import { HeroSection } from "@/components/home/hero-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { PopularServicesSection } from "@/components/home/popular-services-section";
import { PortfolioPreviewSection } from "@/components/home/portfolio-preview-section";
import { ReviewsSection } from "@/components/home/reviews-section";
import { TeamSection, InstagramSection } from "@/components/home/team-section";
import { ContactSection } from "@/components/home/contact-section";
import { SITE_CONFIG } from "@/lib/constants";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "15 Deribasivska St",
    addressLocality: "Odesa",
    postalCode: "65000",
    addressCountry: "UA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE_CONFIG.coordinates.lat,
    longitude: SITE_CONFIG.coordinates.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "11:00",
      closes: "19:00",
    },
  ],
  priceRange: "$$",
  image: `${SITE_CONFIG.url}/og-image.jpg`,
  sameAs: [SITE_CONFIG.instagram, SITE_CONFIG.telegram],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <WhyChooseSection />
      <PopularServicesSection />
      <PortfolioPreviewSection />
      <ReviewsSection />
      <TeamSection />
      <InstagramSection />
      <ContactSection />
    </>
  );
}
