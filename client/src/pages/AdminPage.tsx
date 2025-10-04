import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";
import type { SubscriptionApplication, AdvertisementApplication } from "@shared/schema";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const { data: subscriptionApplications = [], refetch: refetchSubscriptions } = useQuery<SubscriptionApplication[]>({
    queryKey: ["/api/subscription-applications"],
    enabled: isAuthenticated,
    refetchInterval: 5000,
  });

  const { data: advertisementApplications = [], refetch: refetchAdvertisements } = useQuery<AdvertisementApplication[]>({
    queryKey: ["/api/advertisement-applications"],
    enabled: isAuthenticated,
    refetchInterval: 5000,
  });

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <AdminDashboard 
      onLogout={handleLogout}
      subscriptionApplications={subscriptionApplications}
      advertisementApplications={advertisementApplications}
    />
  );
}
