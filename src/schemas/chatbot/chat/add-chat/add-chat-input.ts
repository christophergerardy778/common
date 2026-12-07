import { z } from "zod";

export const addChatInputSchema = z.object({
  content: z.string().trim().min(1),
});

export const addChatUserIdSchema = z.uuidv7();

export type AddChatInput = z.infer<typeof addChatInputSchema>;
