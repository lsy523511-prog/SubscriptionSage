import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { insertSubscriptionApplicationSchema } from "@shared/schema";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";

const formSchema = insertSubscriptionApplicationSchema.extend({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
  phone: z.string().min(10, "올바른 전화번호를 입력해주세요"),
  services: z.array(z.string()).min(1, "최소 하나의 서비스를 선택해주세요"),
  monthlyBudget: z.number().min(0, "월 예상 구독료를 입력해주세요"),
});

type FormValues = z.infer<typeof formSchema>;

const serviceOptions = [
  { id: "ott", label: "OTT (넷플릭스, 디즈니+, 웨이브 등)" },
  { id: "music", label: "음악 스트리밍 (멜론, 스포티파이 등)" },
  { id: "fitness", label: "헬스/피트니스 (요가, 필라테스 등)" },
  { id: "ebook", label: "전자책/웹툰 (밀리의 서재, 리디북스 등)" },
];

export default function SubscriptionApplicationForm({ onSubmit }: { onSubmit: (data: FormValues) => void }) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      services: [],
      monthlyBudget: 0,
    },
  });

  const handleSubmit = (data: FormValues) => {
    console.log("Form submitted:", data);
    onSubmit(data);
    setIsSubmitted(true);
    form.reset();
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto p-12 text-center">
        <CheckCircle2 className="w-16 h-16 text-chart-2 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">신청이 완료되었습니다!</h3>
        <p className="text-muted-foreground">
          빠른 시일 내에 연락드리겠습니다.
        </p>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto p-8 md:p-12">
      <div className="mb-8">
        <h3 className="text-2xl md:text-3xl font-bold mb-2">
          구독 관리 무료 체험 신청
        </h3>
        <p className="text-muted-foreground">
          정보를 입력하시면 맞춤형 구독 분석 리포트를 보내드립니다
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>이름</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="홍길동" 
                    {...field} 
                    data-testid="input-name"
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
                    placeholder="example@email.com" 
                    {...field} 
                    data-testid="input-email"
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
                    placeholder="010-1234-5678" 
                    {...field} 
                    data-testid="input-phone"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="services"
            render={() => (
              <FormItem>
                <FormLabel>사용 중인 구독 서비스 (중복 선택 가능)</FormLabel>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  {serviceOptions.map((service) => (
                    <FormField
                      key={service.id}
                      control={form.control}
                      name="services"
                      render={({ field }) => {
                        return (
                          <FormItem
                            key={service.id}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(service.id)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, service.id])
                                    : field.onChange(
                                        field.value?.filter(
                                          (value) => value !== service.id
                                        )
                                      )
                                }}
                                data-testid={`checkbox-service-${service.id}`}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {service.label}
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="monthlyBudget"
            render={({ field }) => (
              <FormItem>
                <FormLabel>월 예상 구독료 (원)</FormLabel>
                <FormControl>
                  <Input 
                    type="number"
                    placeholder="50000" 
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                    data-testid="input-monthly-budget"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full py-6 text-lg"
            disabled={form.formState.isSubmitting}
            data-testid="button-submit-subscription"
          >
            {form.formState.isSubmitting ? "제출 중..." : "무료 체험 신청하기"}
          </Button>
        </form>
      </Form>
    </Card>
  );
}
