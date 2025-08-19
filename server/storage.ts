import { 
  users, feedbackSessions, feedbackEntries, strategicInsights, systemMetrics,
  type User, type InsertUser, 
  type FeedbackSession, type InsertFeedbackSession,
  type FeedbackEntry, type InsertFeedbackEntry,
  type StrategicInsight, type InsertStrategicInsight,
  type SystemMetrics, type InsertSystemMetrics
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";

export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Feedback session management
  createFeedbackSession(session: InsertFeedbackSession): Promise<FeedbackSession>;
  getFeedbackSession(id: string): Promise<FeedbackSession | undefined>;
  updateFeedbackSessionStatus(id: string, status: string, processingCompleted?: Date): Promise<void>;
  getFeedbackSessionsByUser(userId: string): Promise<FeedbackSession[]>;

  // Feedback entries
  createFeedbackEntry(entry: InsertFeedbackEntry): Promise<FeedbackEntry>;
  getFeedbackEntriesBySession(sessionId: string): Promise<FeedbackEntry[]>;
  updateFeedbackEntry(id: string, updates: Partial<FeedbackEntry>): Promise<void>;

  // Strategic insights
  createStrategicInsight(insight: InsertStrategicInsight): Promise<StrategicInsight>;
  getStrategicInsightsBySession(sessionId: string): Promise<StrategicInsight[]>;

  // System metrics
  createSystemMetrics(metrics: InsertSystemMetrics): Promise<SystemMetrics>;
  getLatestSystemMetrics(): Promise<SystemMetrics | undefined>;
  updateDailyMetrics(updates: Partial<SystemMetrics>): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User management
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Feedback session management
  async createFeedbackSession(session: InsertFeedbackSession): Promise<FeedbackSession> {
    const [feedbackSession] = await db
      .insert(feedbackSessions)
      .values(session)
      .returning();
    return feedbackSession;
  }

  async getFeedbackSession(id: string): Promise<FeedbackSession | undefined> {
    const [session] = await db
      .select()
      .from(feedbackSessions)
      .where(eq(feedbackSessions.id, id));
    return session || undefined;
  }

  async updateFeedbackSessionStatus(id: string, status: string, processingCompleted?: Date): Promise<void> {
    const updateData: any = { status };
    if (status === 'processing') {
      updateData.processingStarted = new Date();
    }
    if (processingCompleted) {
      updateData.processingCompleted = processingCompleted;
    }

    await db
      .update(feedbackSessions)
      .set(updateData)
      .where(eq(feedbackSessions.id, id));
  }

  async getFeedbackSessionsByUser(userId: string): Promise<FeedbackSession[]> {
    return await db
      .select()
      .from(feedbackSessions)
      .where(eq(feedbackSessions.userId, userId))
      .orderBy(desc(feedbackSessions.createdAt));
  }

  // Feedback entries
  async createFeedbackEntry(entry: InsertFeedbackEntry): Promise<FeedbackEntry> {
    const [feedbackEntry] = await db
      .insert(feedbackEntries)
      .values(entry)
      .returning();
    return feedbackEntry;
  }

  async getFeedbackEntriesBySession(sessionId: string): Promise<FeedbackEntry[]> {
    return await db
      .select()
      .from(feedbackEntries)
      .where(eq(feedbackEntries.sessionId, sessionId))
      .orderBy(desc(feedbackEntries.createdAt));
  }

  async updateFeedbackEntry(id: string, updates: Partial<FeedbackEntry>): Promise<void> {
    await db
      .update(feedbackEntries)
      .set(updates)
      .where(eq(feedbackEntries.id, id));
  }

  // Strategic insights
  async createStrategicInsight(insight: InsertStrategicInsight): Promise<StrategicInsight> {
    const [strategicInsight] = await db
      .insert(strategicInsights)
      .values(insight)
      .returning();
    return strategicInsight;
  }

  async getStrategicInsightsBySession(sessionId: string): Promise<StrategicInsight[]> {
    return await db
      .select()
      .from(strategicInsights)
      .where(eq(strategicInsights.sessionId, sessionId))
      .orderBy(desc(strategicInsights.createdAt));
  }

  // System metrics
  async createSystemMetrics(metrics: InsertSystemMetrics): Promise<SystemMetrics> {
    const [systemMetrics] = await db
      .insert(systemMetrics)
      .values(metrics)
      .returning();
    return systemMetrics;
  }

  async getLatestSystemMetrics(): Promise<SystemMetrics | undefined> {
    const [metrics] = await db
      .select()
      .from(systemMetrics)
      .orderBy(desc(systemMetrics.date))
      .limit(1);
    return metrics || undefined;
  }

  async updateDailyMetrics(updates: Partial<SystemMetrics>): Promise<void> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const [existingMetrics] = await db
      .select()
      .from(systemMetrics)
      .where(sql`DATE(${systemMetrics.date}) = DATE(${today})`);

    if (existingMetrics) {
      await db
        .update(systemMetrics)
        .set(updates)
        .where(eq(systemMetrics.id, existingMetrics.id));
    } else {
      await db
        .insert(systemMetrics)
        .values({ ...updates, date: today });
    }
  }
}

export const storage = new DatabaseStorage();
