import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";

const AboutSection = lazy(() => import("@/components/AboutSection"));
const HowItWorksSection = lazy(() => import("@/components/HowItWorksSection"));
const NeuralIntelligenceHub = lazy(() => import("@/components/NeuralIntelligenceHub"));
const ServicesSection = lazy(() => import("@/components/ServicesSection"));
const TestimonialsSection = lazy(() => import("@/components/TestimonialsSection"));
const UseCasesSection = lazy(() => import("@/components/UseCasesSection"));
const BlogSection = lazy(() => import("@/components/BlogSection"));
const PricingSection = lazy(() => import("@/components/PricingSection"));
const FAQSection = lazy(() => import("@/components/FAQSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const EnhancedFooter = lazy(() => import("@/components/EnhancedFooter"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <Suspense fallback={null}>
        <AboutSection />
        <HowItWorksSection />
        <NeuralIntelligenceHub />
        <ServicesSection />
        <TestimonialsSection />
        <UseCasesSection />
        <BlogSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
        <EnhancedFooter />
      </Suspense>
    </div>
  );
};

export default Index;
