import { z } from "zod";

export const getUserChatsInputSchema = z.object({
  limit: z.coerce.number().int().positive().default(10),
  cursor: z.string().min(1).optional(),
});

export type GetUserChatsInput = z.infer<typeof getUserChatsInputSchema>;
