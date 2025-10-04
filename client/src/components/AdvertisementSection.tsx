import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { insertAdvertisementApplicationSchema } from "@shared/schema";
import { z } from "zod";
import { Megaphone, CheckCircle2 } from "lucide-react";

const formSchema = insertAdvertisementApplicationSchema.extend({
  companyName: z.string().min(1, "기업명을 입력해주세요"),
  representativeName: z.string().min(1, "대표자명을 입력해주세요"),
  phone: z.string().min(10, "올바른 전화번호를 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdvertisementSection({ onSubmit }: { onSubmit: (data: FormValues) => void }) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      representativeName: "",
      phone: "",
      email: "",
    },
  });

  const handleSubmit = (data: FormValues) => {
    console.log("Ad form submitted:", data);
    onSubmit(data);
    setIsSubmitted(true);
    form.reset();
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section className="py-16 md:py-24 px-4 bg-muted/50 border-t-2 border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Megaphone className="w-4 h-4" />
              <span>광고주 모집</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold">
              10,000명의 사회초년생에게<br />
              당신의 서비스를 알리세요
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              구독 관리 앱에 광고를 넣고, 생활 속 절약 경험과 함께 브랜드를 노출하세요. 
              실제 절약 데이터를 기반으로 높은 전환률을 보장합니다.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">월 10,000+ 액티브 유저</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">20-30대 타겟 고객층</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">실제 절약 데이터 기반 높은 전환률</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">생활 속 자연스러운 브랜드 노출</span>
              </div>
            </div>
          </div>
          
          <div>
            {isSubmitted ? (
              <div className="bg-background rounded-2xl p-12 text-center border border-border">
                <CheckCircle2 className="w-16 h-16 text-chart-2 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">신청이 완료되었습니다!</h3>
                <p className="text-muted-foreground">
                  담당자가 빠르게 연락드리겠습니다.
                </p>
              </div>
            ) : (
              <div className="bg-background rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-bold mb-6">광고 신청하기</h3>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="companyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>기업명</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="(주)스마트컴퍼니" 
                              {...field} 
                              data-testid="input-ad-company-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="representativeName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>대표자명</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="홍길동" 
                              {...field} 
                              data-testid="input-ad-representative-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>전화번호</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="02-1234-5678" 
                              {...field} 
                              data-testid="input-ad-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>이메일</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="business@company.com" 
                              {...field} 
                              data-testid="input-ad-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full"
                      disabled={form.formState.isSubmitting}
                      data-testid="button-submit-advertisement"
                    >
                      {form.formState.isSubmitting ? "제출 중..." : "광고 신청하기"}
                    </Button>
                  </form>
                </Form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
