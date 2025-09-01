import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEmailSubscriptionSchema, insertPhysicalBookRequestSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Email subscription endpoint
  app.post("/api/email-subscription", async (req, res) => {
    try {
      const validatedData = insertEmailSubscriptionSchema.parse(req.body);
      const subscription = await storage.createEmailSubscription(validatedData);
      res.json({ success: true, subscription });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid input data",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to create subscription" 
        });
      }
    }
  });

  // Physical book request endpoint
  app.post("/api/physical-book-request", async (req, res) => {
    try {
      const validatedData = insertPhysicalBookRequestSchema.parse(req.body);
      const request = await storage.createPhysicalBookRequest(validatedData);
      res.json({ success: true, request });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid input data",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to create request" 
        });
      }
    }
  });

  // Get all email subscriptions (for admin purposes)
  app.get("/api/email-subscriptions", async (req, res) => {
    try {
      const subscriptions = await storage.getEmailSubscriptions();
      res.json({ success: true, subscriptions });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch subscriptions" 
      });
    }
  });

  // Get all physical book requests (for admin purposes)
  app.get("/api/physical-book-requests", async (req, res) => {
    try {
      const requests = await storage.getPhysicalBookRequests();
      res.json({ success: true, requests });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch requests" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
