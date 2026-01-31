import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

// Mock logic for agricultural responses
function getMockResponse(query: string): { response: string; context: string; score: number } {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes("cotton") || lowerQuery.includes("leaf curl")) {
    return {
      response: "Leaf curl disease in cotton crops can be managed by controlling whitefly populations and using resistant crop varieties. It is recommended to spray Imidacloprid 17.8 SL @ 3ml/10 lit of water.",
      context: "Cotton",
      score: 95
    };
  } else if (lowerQuery.includes("wheat") || lowerQuery.includes("rust")) {
    return {
      response: "Yellow rust in wheat is a fungal disease. Apply Propiconazole 25 EC @ 0.1% (1ml/lit) immediately after appearance of disease symptoms.",
      context: "Wheat",
      score: 92
    };
  } else if (lowerQuery.includes("rice") || lowerQuery.includes("blast")) {
    return {
      response: "Rice blast can be controlled by seed treatment with Tricyclazole 75 WP @ 3g/kg seed. In standing crop, spray Tricyclazole 75 WP @ 0.6g/lit of water.",
      context: "Rice",
      score: 88
    };
  } else if (lowerQuery.includes("potato") || lowerQuery.includes("blight")) {
    return {
      response: "Late blight of potato is a serious disease. Prophylactic spray of Mancozeb @ 2g/lit is effective. If disease appears, spray Cymoxanil + Mancozeb @ 2g/lit.",
      context: "Potato",
      score: 90
    };
  } else {
    return {
      response: "Based on the analysis of your query, it is recommended to consult a local agricultural extension officer for specific advice. General best practices include maintaining soil health and proper irrigation.",
      context: "General Agriculture",
      score: 75
    };
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Submit Query
  app.post(api.queries.submit.path, async (req, res) => {
    try {
      const input = api.queries.submit.input.parse(req.body);
      
      // Simulate NLP processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockResult = getMockResponse(input.queryText);
      
      const savedQuery = await storage.saveQuery(
        input.queryText,
        mockResult.response,
        mockResult.context,
        mockResult.score
      );
      
      res.json(savedQuery); // 200 OK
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

  // List Queries (History)
  app.get(api.queries.list.path, async (req, res) => {
      const queries = await storage.getRecentQueries();
      res.json(queries);
  });

  // Submit Feedback
  app.post(api.feedback.submit.path, async (req, res) => {
    try {
      const input = api.feedback.submit.input.parse(req.body);
      const feedback = await storage.createFeedback(input);
      res.status(201).json(feedback);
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

  return httpServer;
}
