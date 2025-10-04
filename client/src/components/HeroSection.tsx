import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export default function HeroSection({ onScrollToForm }: { onScrollToForm: () => void }) {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-b from-primary/5 to-background px-4 py-16">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>10,000+ 사회초년생이 사용 중</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              안 쓰는 구독료,<br />
              <span className="text-primary">자동으로 찾아내</span><br />
              절약해드립니다
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              매달 얼마나 쓰는지 모르겠다고요? 스마트 구독 매니저가 모든 구독을 추적하고, 
              사용하지 않는 서비스를 찾아내 당신의 지갑을 지켜드립니다.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6"
                onClick={onScrollToForm}
                data-testid="button-hero-cta"
              >
                무료로 시작하기
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-6"
                data-testid="button-hero-learn-more"
              >
                더 알아보기
              </Button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">평균 32%</div>
                <div className="text-sm text-muted-foreground">구독료 절감</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div>
                <div className="text-3xl font-bold text-primary">10,000+</div>
                <div className="text-sm text-muted-foreground">만족한 사용자</div>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center justify-center">
            <div className="w-full max-w-lg aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/10">
              <div className="text-center space-y-4 p-8">
                <div className="text-6xl font-bold text-primary">₩450,000</div>
                <div className="text-xl text-muted-foreground">연간 절약 예상액</div>
                <div className="pt-4 space-y-2">
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="text-sm">사용 안함: Netflix</span>
                    <span className="text-sm font-semibold text-destructive">-₩13,500</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="text-sm">중복: 음악 스트리밍</span>
                    <span className="text-sm font-semibold text-destructive">-₩9,900</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="text-sm">무료체험 종료 임박</span>
                    <span className="text-sm font-semibold text-chart-2">알림 설정됨</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
