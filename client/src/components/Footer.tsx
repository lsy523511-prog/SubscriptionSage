import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">스마트 구독 매니저</h3>
            <p className="text-background/80">
              사회초년생의 지갑을 지키는 가장 스마트한 방법
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">서비스</h4>
            <ul className="space-y-2 text-background/80">
              <li>구독 관리</li>
              <li>비용 분석</li>
              <li>자동 알림</li>
              <li>해지 지원</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">문의</h4>
            <div className="flex items-center gap-2 text-background/80">
              <Mail className="w-4 h-4" />
              <a href="mailto:support@smartsub.kr" className="hover:text-background">
                support@smartsub.kr
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center text-background/60 text-sm">
          <p>&copy; 2024 스마트 구독 매니저. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
