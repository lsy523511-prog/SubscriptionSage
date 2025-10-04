import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const subscriptionApplications = pgTable("subscription_applications", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  services: text("services").array().notNull(),
  monthlyBudget: integer("monthly_budget").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const advertisementApplications = pgTable("advertisement_applications", {
  id: serial("id").primaryKey(),
  companyName: text("company_name").notNull(),
  representativeName: text("representative_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSubscriptionApplicationSchema = createInsertSchema(subscriptionApplications).omit({
  id: true,
  createdAt: true,
});

export const insertAdvertisementApplicationSchema = createInsertSchema(advertisementApplications).omit({
  id: true,
  createdAt: true,
});

export type InsertSubscriptionApplication = z.infer<typeof insertSubscriptionApplicationSchema>;
export type SubscriptionApplication = typeof subscriptionApplications.$inferSelect;

export type InsertAdvertisementApplication = z.infer<typeof insertAdvertisementApplicationSchema>;
export type AdvertisementApplication = typeof advertisementApplications.$inferSelect;
