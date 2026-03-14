import { z } from 'zod';
import { insertQuerySchema, insertFeedbackSchema, queries, feedback } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  queries: {
    submit: {
      method: 'POST' as const,
      path: '/api/queries',
      input: z.object({ queryText: z.string().min(3, "Query must be at least 3 characters") }),
      responses: {
        200: z.custom<typeof queries.$inferSelect>(), // Returns the processed query with response
        400: errorSchemas.validation,
      },
    },
    list: {
        method: 'GET' as const,
        path: '/api/queries',
        responses: {
            200: z.array(z.custom<typeof queries.$inferSelect>()),
        }
    }
  },
  feedback: {
    submit: {
      method: 'POST' as const,
      path: '/api/feedback',
      input: insertFeedbackSchema,
      responses: {
        201: z.custom<typeof feedback.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

// Base URL for API: use VITE_API_URL if set (e.g. http://127.0.0.1:8001). Vite loads .env from project root (envDir in vite.config).
const API_BASE =
  typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_API_URL
    ? String((import.meta as any).env.VITE_API_URL).replace(/\/+$/, "")
    : "";

// ============================================
// REQUIRED: buildUrl helper
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  const normalizedPath = url.startsWith("/") ? url : `/${url}`;
  if (!API_BASE) return normalizedPath;
  return `${API_BASE}${normalizedPath}`;
}

// ============================================
// TYPE HELPERS
// ============================================
export type SubmitQueryInput = z.infer<typeof api.queries.submit.input>;
export type QueryResponse = z.infer<typeof api.queries.submit.responses[200]>;
/** Phase 2: response may include optional real-time advisory context */
export type QueryResponseWithContext = QueryResponse & { advisoryContext?: Record<string, string> };
export type FeedbackInput = z.infer<typeof api.feedback.submit.input>;
