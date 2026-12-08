import { z } from "zod";

export const getUserChatsOutputSchema = z.object({
  items: z.array(
    z.object({
      id: z.uuidv7(),
      name: z.string(),
      createdAt: z.iso.datetime(),
      lastActivityAt: z.iso.datetime(),
    }),
  ),
  hasMore: z.boolean(),
  nextCursor: z.string().nullable(),
});

export type GetUserChatsOutput = z.infer<typeof getUserChatsOutputSchema>;
