import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const waitlist = pgTable("waitlist", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  businessType: text("business_type"),
  messagesPerDay: text("messages_per_day"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertWaitlistSchema = createInsertSchema(waitlist).pick({
  email: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
});

export const updateBusinessTypeSchema = z.object({
  businessType: z.string().min(1, "Please select or enter your business type"),
});

export const updateMessagesPerDaySchema = z.object({
  messagesPerDay: z.string().min(1, "Please select messages per day"),
});

export type InsertWaitlist = z.infer<typeof insertWaitlistSchema>;
export type UpdateBusinessType = z.infer<typeof updateBusinessTypeSchema>;
export type UpdateMessagesPerDay = z.infer<typeof updateMessagesPerDaySchema>;
export type WaitlistEntry = typeof waitlist.$inferSelect;
