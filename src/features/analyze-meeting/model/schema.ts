import { z } from 'zod';

const nonEmptyText = z.string().trim().min(1);
export const analysisSchema = z.object({
  talk: nonEmptyText,
  tasks: z.array(nonEmptyText),
});
