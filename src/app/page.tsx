import AnnouncementBar from "@/components/layout/AnnouncementBar";
import HeroSection from "@/components/sections/HeroSection";
import FabricSection from "@/components/sections/FabricSection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import TrustSection from "@/components/sections/TrustSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import NewsletterSection from "@/components/sections/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <HeroSection />
      <FabricSection />
      <FeaturedProducts />
      <TrustSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
