import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, real, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("analyst"),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const feedbackSessions = pgTable("feedback_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  rawFeedback: text("raw_feedback").notNull(),
  status: text("status").notNull().default("pending"), // pending, processing, completed, failed
  strategicGoals: jsonb("strategic_goals").notNull(),
  processingStarted: timestamp("processing_started"),
  processingCompleted: timestamp("processing_completed"),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const feedbackEntries = pgTable("feedback_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => feedbackSessions.id).notNull(),
  originalText: text("original_text").notNull(),
  sentiment: text("sentiment"), // positive, negative, neutral
  confidence: real("confidence"),
  category: text("category"), // bug, feature_request, compliance, strategic_input
  priority: text("priority"), // high, medium, low
  businessValue: text("business_value"), // high, medium, low
  strategicAlignment: text("strategic_alignment"),
  alignmentScore: real("alignment_score"),
  processed: boolean("processed").default(false),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const strategicInsights = pgTable("strategic_insights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => feedbackSessions.id).notNull(),
  entryId: varchar("entry_id").references(() => feedbackEntries.id).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  priority: text("priority").notNull(),
  confidence: real("confidence").notNull(),
  strategicAlignment: text("strategic_alignment").notNull(),
  alignmentScore: real("alignment_score").notNull(),
  clientImpact: text("client_impact"),
  businessValue: text("business_value"),
  recommendedActions: jsonb("recommended_actions"),
  estimatedEffort: text("estimated_effort"),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const systemMetrics = pgTable("system_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: timestamp("date").default(sql`now()`),
  apiCalls: integer("api_calls").default(0),
  processingTime: real("processing_time"),
  costAnalysis: real("cost_analysis"),
  complianceScore: real("compliance_score"),
  totalFeedback: integer("total_feedback").default(0),
  highPriorityCount: integer("high_priority_count").default(0),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertFeedbackSessionSchema = createInsertSchema(feedbackSessions).omit({
  id: true,
  processingStarted: true,
  processingCompleted: true,
  createdAt: true,
});

export const insertFeedbackEntrySchema = createInsertSchema(feedbackEntries).omit({
  id: true,
  processed: true,
  createdAt: true,
});

export const insertStrategicInsightSchema = createInsertSchema(strategicInsights).omit({
  id: true,
  createdAt: true,
});

export const insertSystemMetricsSchema = createInsertSchema(systemMetrics).omit({
  id: true,
  date: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type FeedbackSession = typeof feedbackSessions.$inferSelect;
export type InsertFeedbackSession = z.infer<typeof insertFeedbackSessionSchema>;

export type FeedbackEntry = typeof feedbackEntries.$inferSelect;
export type InsertFeedbackEntry = z.infer<typeof insertFeedbackEntrySchema>;

export type StrategicInsight = typeof strategicInsights.$inferSelect;
export type InsertStrategicInsight = z.infer<typeof insertStrategicInsightSchema>;

export type SystemMetrics = typeof systemMetrics.$inferSelect;
export type InsertSystemMetrics = z.infer<typeof insertSystemMetricsSchema>;
