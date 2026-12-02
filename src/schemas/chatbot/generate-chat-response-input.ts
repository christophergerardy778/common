import { z } from "zod";

export const generateChatResponseInputSchema = z.object({
  chatId: z.uuidv4(),
  content: z.string().trim().min(1),
});

export type GenerateChatResponseInput = z.infer<
  typeof generateChatResponseInputSchema
>;
