import AdminDashboard from '../AdminDashboard';

const mockSubscriptionApplications = [
  {
    id: 1,
    name: "김철수",
    email: "chulsu@example.com",
    phone: "010-1234-5678",
    services: ["ott", "music"],
    monthlyBudget: 30000,
    createdAt: new Date("2024-10-01T10:30:00"),
  },
  {
    id: 2,
    name: "이영희",
    email: "younghee@example.com",
    phone: "010-9876-5432",
    services: ["fitness", "ebook"],
    monthlyBudget: 45000,
    createdAt: new Date("2024-10-02T14:20:00"),
  },
];

const mockAdvertisementApplications = [
  {
    id: 1,
    companyName: "(주)스마트미디어",
    representativeName: "박대표",
    phone: "02-1234-5678",
    email: "contact@smartmedia.kr",
    createdAt: new Date("2024-10-01T09:15:00"),
  },
];

export default function AdminDashboardExample() {
  return (
    <AdminDashboard
      onLogout={() => console.log('Logout')}
      subscriptionApplications={mockSubscriptionApplications}
      advertisementApplications={mockAdvertisementApplications}
    />
  );
}
