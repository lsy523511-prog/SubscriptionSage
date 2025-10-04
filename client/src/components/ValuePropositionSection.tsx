import { Card } from "@/components/ui/card";
import { BarChart3, Bell, MousePointerClick, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: BarChart3,
    title: "안 쓰는 구독료, 자동으로 찾아내 절약",
    description: "AI가 사용 패턴을 분석해 실제로 쓰지 않는 구독 서비스를 찾아냅니다. 월평균 3만원 이상 절약 가능!"
  },
  {
    icon: MousePointerClick,
    title: "OTT·음악·클라우드 한눈에 관리",
    description: "넷플릭스, 유튜브 프리미엄, 스포티파이 등 모든 구독을 하나의 대시보드에서 확인하세요."
  },
  {
    icon: Bell,
    title: "무료체험 끝나기 전 알림",
    description: "무료체험 종료 3일 전 자동 알림! 원치 않는 과금을 미리 방지합니다."
  },
  {
    icon: ShieldCheck,
    title: "원클릭 해지/최적화",
    description: "사용하지 않는 서비스는 원클릭으로 해지 요청. 더 저렴한 플랜으로 자동 최적화 제안."
  }
];

export default function ValuePropositionSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            왜 스마트 구독 매니저를 사용해야 할까요?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            사회초년생의 지갑을 지키는 가장 스마트한 방법
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="p-8 hover-elevate transition-shadow"
              data-testid={`card-benefit-${index}`}
            >
              <benefit.icon className="w-16 h-16 text-primary mb-6" />
              <h3 className="text-xl md:text-2xl font-bold mb-4">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
