import { z } from 'zod';

export const companionSchema = z.object({
  name: z.string().min(2).max(40),
  avatarUrl: z.string().url().optional(),
  voice: z.string().min(2),
  tone: z.string().min(2),
  backstory: z.string().min(10),
  personality: z.array(z.string()).min(1),
  systemPrompt: z.string().min(20)
});
