import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSubscriptionApplicationSchema, insertAdvertisementApplicationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/subscription-applications", async (req, res) => {
    try {
      const validatedData = insertSubscriptionApplicationSchema.parse(req.body);
      const newApp = await storage.createSubscriptionApplication(validatedData);
      res.json(newApp);
    } catch (error: any) {
      console.error("Error creating subscription application:", error);
      res.status(400).json({ error: error.message || "Invalid data" });
    }
  });

  app.get("/api/subscription-applications", async (req, res) => {
    try {
      const apps = await storage.getSubscriptionApplications();
      res.json(apps);
    } catch (error: any) {
      console.error("Error fetching subscription applications:", error);
      res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  app.post("/api/advertisement-applications", async (req, res) => {
    try {
      const validatedData = insertAdvertisementApplicationSchema.parse(req.body);
      const newApp = await storage.createAdvertisementApplication(validatedData);
      res.json(newApp);
    } catch (error: any) {
      console.error("Error creating advertisement application:", error);
      res.status(400).json({ error: error.message || "Invalid data" });
    }
  });

  app.get("/api/advertisement-applications", async (req, res) => {
    try {
      const apps = await storage.getAdvertisementApplications();
      res.json(apps);
    } catch (error: any) {
      console.error("Error fetching advertisement applications:", error);
      res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
