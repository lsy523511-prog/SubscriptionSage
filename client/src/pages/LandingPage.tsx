import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import ValuePropositionSection from "@/components/ValuePropositionSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import SubscriptionApplicationForm from "@/components/SubscriptionApplicationForm";
import AdvertisementSection from "@/components/AdvertisementSection";
import Footer from "@/components/Footer";

export default function LandingPage() {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubscriptionSubmit = (data: any) => {
    console.log("Subscription application:", data);
  };

  const handleAdvertisementSubmit = (data: any) => {
    console.log("Advertisement application:", data);
  };

  return (
    <div className="min-h-screen">
      <HeroSection onScrollToForm={scrollToForm} />
      <ValuePropositionSection />
      <HowItWorksSection />
      
      <section className="py-16 md:py-24 px-4" ref={formRef}>
        <SubscriptionApplicationForm onSubmit={handleSubscriptionSubmit} />
      </section>
      
      <AdvertisementSection onSubmit={handleAdvertisementSubmit} />
      <Footer />
    </div>
  );
}
