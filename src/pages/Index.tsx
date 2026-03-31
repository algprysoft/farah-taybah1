import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandsMarquee from "@/components/BrandsMarquee";
import AboutPreview from "@/components/AboutPreview";
import FeaturedProducts from "@/components/FeaturedProducts";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import LogisticsHighlights from "@/components/LogisticsHighlights";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <LogisticsHighlights />
      <FeaturedProducts />
      <BrandsMarquee />
      <AboutPreview />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
