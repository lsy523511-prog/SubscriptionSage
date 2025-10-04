import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LogOut, Users, Megaphone } from "lucide-react";
import type { SubscriptionApplication, AdvertisementApplication } from "@shared/schema";

interface AdminDashboardProps {
  onLogout: () => void;
  subscriptionApplications: SubscriptionApplication[];
  advertisementApplications: AdvertisementApplication[];
}

export default function AdminDashboard({ 
  onLogout, 
  subscriptionApplications, 
  advertisementApplications 
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("subscriptions");

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">관리자 대시보드</h1>
          <Button 
            variant="outline" 
            onClick={onLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">구독 관리 신청</p>
                <p className="text-3xl font-bold">{subscriptionApplications.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Megaphone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">광고 신청</p>
                <p className="text-3xl font-bold">{advertisementApplications.length}</p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full md:w-auto grid-cols-2 md:inline-grid">
            <TabsTrigger value="subscriptions" data-testid="tab-subscriptions">
              구독 관리 신청 ({subscriptionApplications.length})
            </TabsTrigger>
            <TabsTrigger value="advertisements" data-testid="tab-advertisements">
              광고 신청 ({advertisementApplications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="subscriptions">
            <Card>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>이름</TableHead>
                      <TableHead>이메일</TableHead>
                      <TableHead>전화번호</TableHead>
                      <TableHead>구독 서비스</TableHead>
                      <TableHead>월 예상 구독료</TableHead>
                      <TableHead>신청일시</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subscriptionApplications.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                          아직 신청 데이터가 없습니다.
                        </TableCell>
                      </TableRow>
                    ) : (
                      subscriptionApplications.map((app) => (
                        <TableRow key={app.id} data-testid={`row-subscription-${app.id}`}>
                          <TableCell className="font-medium">{app.id}</TableCell>
                          <TableCell>{app.name}</TableCell>
                          <TableCell>{app.email}</TableCell>
                          <TableCell>{app.phone}</TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {app.services.map((service, idx) => (
                                <span 
                                  key={idx}
                                  className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs"
                                >
                                  {service}
                                </span>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>{formatCurrency(app.monthlyBudget)}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(app.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="advertisements">
            <Card>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>기업명</TableHead>
                      <TableHead>대표자명</TableHead>
                      <TableHead>전화번호</TableHead>
                      <TableHead>이메일</TableHead>
                      <TableHead>신청일시</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {advertisementApplications.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                          아직 신청 데이터가 없습니다.
                        </TableCell>
                      </TableRow>
                    ) : (
                      advertisementApplications.map((app) => (
                        <TableRow key={app.id} data-testid={`row-advertisement-${app.id}`}>
                          <TableCell className="font-medium">{app.id}</TableCell>
                          <TableCell>{app.companyName}</TableCell>
                          <TableCell>{app.representativeName}</TableCell>
                          <TableCell>{app.phone}</TableCell>
                          <TableCell>{app.email}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(app.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
