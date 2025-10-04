import { 
  subscriptionApplications,
  advertisementApplications,
  type SubscriptionApplication,
  type InsertSubscriptionApplication,
  type AdvertisementApplication,
  type InsertAdvertisementApplication
} from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  getSubscriptionApplications(): Promise<SubscriptionApplication[]>;
  createSubscriptionApplication(app: InsertSubscriptionApplication): Promise<SubscriptionApplication>;
  getAdvertisementApplications(): Promise<AdvertisementApplication[]>;
  createAdvertisementApplication(app: InsertAdvertisementApplication): Promise<AdvertisementApplication>;
}

export class DatabaseStorage implements IStorage {
  async getSubscriptionApplications(): Promise<SubscriptionApplication[]> {
    return await db.select().from(subscriptionApplications).orderBy(subscriptionApplications.createdAt);
  }

  async createSubscriptionApplication(app: InsertSubscriptionApplication): Promise<SubscriptionApplication> {
    const [newApp] = await db
      .insert(subscriptionApplications)
      .values(app)
      .returning();
    return newApp;
  }

  async getAdvertisementApplications(): Promise<AdvertisementApplication[]> {
    return await db.select().from(advertisementApplications).orderBy(advertisementApplications.createdAt);
  }

  async createAdvertisementApplication(app: InsertAdvertisementApplication): Promise<AdvertisementApplication> {
    const [newApp] = await db
      .insert(advertisementApplications)
      .values(app)
      .returning();
    return newApp;
  }
}

export const storage = new DatabaseStorage();
