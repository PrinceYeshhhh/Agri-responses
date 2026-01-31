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
  return url;
}

// ============================================
// TYPE HELPERS
// ============================================
export type SubmitQueryInput = z.infer<typeof api.queries.submit.input>;
export type QueryResponse = z.infer<typeof api.queries.submit.responses[200]>;
export type FeedbackInput = z.infer<typeof api.feedback.submit.input>;
