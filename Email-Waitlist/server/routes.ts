import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.waitlist.create.path, async (req, res) => {
    try {
      const input = api.waitlist.create.input.parse(req.body);
      const entry = await storage.createWaitlistEntry(input);
      res.status(201).json(entry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      if (err instanceof Error && 'code' in err && err.code === '23505') {
        return res.status(409).json({ message: "This email is already on the waitlist." });
      }
      throw err;
    }
  });

  app.patch('/api/waitlist/:id/business-type', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.waitlist.updateBusinessType.input.parse(req.body);
      const updated = await storage.updateBusinessType(id, input);
      if (!updated) {
        return res.status(404).json({ message: "Entry not found" });
      }
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch('/api/waitlist/:id/messages-per-day', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.waitlist.updateMessagesPerDay.input.parse(req.body);
      const updated = await storage.updateMessagesPerDay(id, input);
      if (!updated) {
        return res.status(404).json({ message: "Entry not found" });
      }
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.waitlist.count.path, async (req, res) => {
    const count = await storage.getWaitlistCount();
    res.json({ count });
  });

  return httpServer;
}
