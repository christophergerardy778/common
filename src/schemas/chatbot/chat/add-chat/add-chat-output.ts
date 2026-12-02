import { z } from "zod";

export const addChatOutputSchema = z.object({
  id: z.uuidv7(),
  name: z.string(),
});

export type AddChatOutput = z.infer<typeof addChatOutputSchema>;
