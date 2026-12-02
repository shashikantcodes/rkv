import HeroSection from "@/components/home/HeroSection";
import TrustMarquee from "@/components/home/TrustMarquee";
import ServiceDivisions from "@/components/home/ServiceDivisions";
import CyberSecuritySpotlight from "@/components/home/CyberSecuritySpotlight";
import FundingSchemesPreview from "@/components/home/FundingSchemesPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HomeCTA from "@/components/home/HomeCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustMarquee />
      <ServiceDivisions />
      <CyberSecuritySpotlight />
      <FundingSchemesPreview />
      <WhyChooseUs />
      <HomeCTA />
    </>
  );
}

