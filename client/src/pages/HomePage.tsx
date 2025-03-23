import HeroSlider from "@/components/home/HeroSlider";
import SectorCards from "@/components/home/SectorCards";
import PartnerSection from "@/components/home/PartnerSection";
import ServicesSection from "@/components/home/ServicesSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import SolutionsSection from "@/components/home/SolutionsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import AboutSection from "@/components/home/AboutSection";
import CaseStudiesSection from "@/components/home/CaseStudiesSection";
import TopFeaturesSection from "@/components/home/TopFeaturesSection";
import CtaSection from "@/components/home/CtaSection";

const HomePage = () => {
  return (
    <main className="overflow-hidden">
      <div className="relative">
        <HeroSlider />
        <SectorCards />
      </div>
      <div className="pt-32"> {/* Added padding to account for the overlapping cards */}
        <PartnerSection />
        <ServicesSection />
        <IndustriesSection />
        <SolutionsSection />
        <TestimonialsSection />
        <AboutSection />
        <CaseStudiesSection />
        <TopFeaturesSection />
        <CtaSection />
      </div>
    </main>
  );
};

export default HomePage;
