const steps = [
  {
    number: "1",
    title: "간단한 정보 입력",
    description: "사용 중인 구독 서비스와 월 예상 구독료만 알려주세요"
  },
  {
    number: "2",
    title: "AI 분석 리포트 수령",
    description: "24시간 내 맞춤형 구독 분석 리포트를 이메일로 받으세요"
  },
  {
    number: "3",
    title: "똑똑한 절약 시작",
    description: "추천에 따라 불필요한 구독을 정리하고 매달 돈을 절약하세요"
  }
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            이렇게 간단합니다
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            3단계로 시작하는 스마트한 구독 관리
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative" data-testid={`step-${index}`}>
              <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                {step.number}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 border-t-2 border-dashed border-primary/30"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
