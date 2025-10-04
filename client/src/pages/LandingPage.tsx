import { useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import HeroSection from "@/components/HeroSection";
import ValuePropositionSection from "@/components/ValuePropositionSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import SubscriptionApplicationForm from "@/components/SubscriptionApplicationForm";
import AdvertisementSection from "@/components/AdvertisementSection";
import Footer from "@/components/Footer";
import { apiRequest } from "@/lib/queryClient";
import type { InsertSubscriptionApplication, InsertAdvertisementApplication } from "@shared/schema";

export default function LandingPage() {
  const formRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const subscriptionMutation = useMutation({
    mutationFn: async (data: InsertSubscriptionApplication) => {
      const res = await apiRequest("POST", "/api/subscription-applications", data);
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "신청이 완료되었습니다!",
        description: "빠른 시일 내에 연락드리겠습니다.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "신청 중 오류가 발생했습니다",
        description: error.message || "다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const advertisementMutation = useMutation({
    mutationFn: async (data: InsertAdvertisementApplication) => {
      const res = await apiRequest("POST", "/api/advertisement-applications", data);
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "광고 신청이 완료되었습니다!",
        description: "담당자가 빠르게 연락드리겠습니다.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "신청 중 오류가 발생했습니다",
        description: error.message || "다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const handleSubscriptionSubmit = (data: any) => {
    subscriptionMutation.mutate(data);
  };

  const handleAdvertisementSubmit = (data: any) => {
    advertisementMutation.mutate(data);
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
