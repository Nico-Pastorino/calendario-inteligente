import { z } from "zod";

export const eventSchema = z.object({
  title: z.string().min(2),
  date: z.string().min(1),
  startTime: z.string().min(1),
  endTime: z.string().min(1),
  location: z.string().optional().default(""),
  description: z.string().optional().default(""),
  category: z.string().optional().default(""),
  color: z.string().optional().default("#2563eb")
});
