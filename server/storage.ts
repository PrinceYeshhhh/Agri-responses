import { db } from "./db";
import {
  queries,
  feedback,
  type SubmitFeedbackRequest,
  type Query,
  type Feedback
} from "@shared/schema";

export interface IStorage {
  // Queries
  saveQuery(queryText: string, responseText: string, cropContext: string, relevanceScore: number): Promise<Query>;
  getRecentQueries(): Promise<Query[]>;
  
  // Feedback
  createFeedback(feedbackData: SubmitFeedbackRequest): Promise<Feedback>;
}

export class DatabaseStorage implements IStorage {
  async saveQuery(queryText: string, responseText: string, cropContext: string, relevanceScore: number): Promise<Query> {
    const [newQuery] = await db.insert(queries).values({
      queryText,
      responseText,
      cropContext,
      relevanceScore
    }).returning();
    return newQuery;
  }

  async getRecentQueries(): Promise<Query[]> {
    return await db.select().from(queries).limit(10).orderBy(queries.createdAt);
  }

  async createFeedback(feedbackData: SubmitFeedbackRequest): Promise<Feedback> {
    const [newFeedback] = await db.insert(feedback).values(feedbackData).returning();
    return newFeedback;
  }
}

export const storage = new DatabaseStorage();
