import { z } from "zod";

export const addChatInputSchema = z.object({
  userId: z.uuidv7(),
  content: z.string().trim().min(1),
});

export type AddChatInput = z.infer<typeof addChatInputSchema>;
