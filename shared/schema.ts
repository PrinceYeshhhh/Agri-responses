import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const queries = pgTable("queries", {
  id: serial("id").primaryKey(),
  queryText: text("query_text").notNull(),
  responseText: text("response_text").notNull(),
  cropContext: text("crop_context"), // e.g., "Cotton", "Wheat"
  relevanceScore: integer("relevance_score"), // 0-100
  createdAt: timestamp("created_at").defaultNow(),
});

export const feedback = pgTable("feedback", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertQuerySchema = createInsertSchema(queries).omit({ id: true, createdAt: true, responseText: true, cropContext: true, relevanceScore: true });
export const insertFeedbackSchema = createInsertSchema(feedback).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===

// Base types
export type Query = typeof queries.$inferSelect;
export type Feedback = typeof feedback.$inferSelect;

// Request types
export type SubmitQueryRequest = { queryText: string };
export type SubmitFeedbackRequest = z.infer<typeof insertFeedbackSchema>;

// Response types
export type QueryResponse = Query;

