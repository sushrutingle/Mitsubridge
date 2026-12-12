import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import JourneySection from "@/components/JourneySection";
import StatsSection from "@/components/StatsSection";
import ProductCatalogue from "@/components/ProductCatalogue";
import VideoSection from "@/components/VideoSection";
import MeagStudentBenefits from "@/components/MeagStudentBenefits";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PartnersSection from "@/components/PartnersSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { getHomePageContent } from "@/sanity/queries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  other: {
    "business-profile-verification":
      "_oaQP3Oqc2ukGbXIkTBmpOTflcRZZE8d5WLwTqpr2qs",
  },
};

export default async function Home() {
  const { hero, testimonials } = await getHomePageContent();

  return (
    <>
      <Navbar />
      <Hero
        heading={hero?.heading}
        subheading={hero?.subheading}
        ctaText={hero?.ctaText}
        ctaLink={hero?.ctaLink}
        backgroundImage={hero?.backgroundImage ?? null}
      />
      <ProductCatalogue />
      <VideoSection
        videoId="HkwFplcSNLM"
        title="MEAG AI Pathways"
        description="Discover how our UK CPD-certified programmes transform academic learning into enterprise digital transformation."
      />
      <StatsSection />
      <MeagStudentBenefits />
      <AboutSection />
      <TestimonialsSection testimonials={testimonials} />
      <PartnersSection />
      <CTASection />
      <Footer />
    </>
  );
}
