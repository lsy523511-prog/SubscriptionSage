import { 
  type SubscriptionApplication,
  type InsertSubscriptionApplication,
  type AdvertisementApplication,
  type InsertAdvertisementApplication
} from "@shared/schema";

export interface IStorage {
  getSubscriptionApplications(): Promise<SubscriptionApplication[]>;
  createSubscriptionApplication(app: InsertSubscriptionApplication): Promise<SubscriptionApplication>;
  getAdvertisementApplications(): Promise<AdvertisementApplication[]>;
  createAdvertisementApplication(app: InsertAdvertisementApplication): Promise<AdvertisementApplication>;
}

export class MemStorage implements IStorage {
  private subscriptionApplications: SubscriptionApplication[] = [];
  private advertisementApplications: AdvertisementApplication[] = [];
  private subIdCounter = 1;
  private adIdCounter = 1;

  async getSubscriptionApplications(): Promise<SubscriptionApplication[]> {
    return this.subscriptionApplications;
  }

  async createSubscriptionApplication(app: InsertSubscriptionApplication): Promise<SubscriptionApplication> {
    const newApp: SubscriptionApplication = {
      ...app,
      id: this.subIdCounter++,
      createdAt: new Date(),
    };
    this.subscriptionApplications.push(newApp);
    return newApp;
  }

  async getAdvertisementApplications(): Promise<AdvertisementApplication[]> {
    return this.advertisementApplications;
  }

  async createAdvertisementApplication(app: InsertAdvertisementApplication): Promise<AdvertisementApplication> {
    const newApp: AdvertisementApplication = {
      ...app,
      id: this.adIdCounter++,
      createdAt: new Date(),
    };
    this.advertisementApplications.push(newApp);
    return newApp;
  }
}

export const storage = new MemStorage();
