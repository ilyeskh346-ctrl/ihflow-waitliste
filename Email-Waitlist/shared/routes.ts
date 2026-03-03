import { z } from 'zod';
import { insertWaitlistSchema, updateBusinessTypeSchema, updateMessagesPerDaySchema, waitlist } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  conflict: z.object({
    message: z.string(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  waitlist: {
    create: {
      method: 'POST' as const,
      path: '/api/waitlist',
      input: insertWaitlistSchema,
      responses: {
        201: z.custom<typeof waitlist.$inferSelect>(),
        409: errorSchemas.conflict,
        400: errorSchemas.validation,
      },
    },
    updateBusinessType: {
      method: 'PATCH' as const,
      path: '/api/waitlist/:id/business-type',
      input: updateBusinessTypeSchema,
      responses: {
        200: z.custom<typeof waitlist.$inferSelect>(),
        404: errorSchemas.notFound,
        400: errorSchemas.validation,
      },
    },
    updateMessagesPerDay: {
      method: 'PATCH' as const,
      path: '/api/waitlist/:id/messages-per-day',
      input: updateMessagesPerDaySchema,
      responses: {
        200: z.custom<typeof waitlist.$inferSelect>(),
        404: errorSchemas.notFound,
        400: errorSchemas.validation,
      },
    },
    count: {
      method: 'GET' as const,
      path: '/api/waitlist/count',
      responses: {
        200: z.object({ count: z.number() }),
      },
    }
  },
};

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

export type WaitlistInput = z.infer<typeof api.waitlist.create.input>;
