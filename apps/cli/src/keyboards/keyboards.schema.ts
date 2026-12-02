import { z } from "zod";

export const FlashSchema = z.object({
  preset: z.string(),
  label: z.string().optional(),
  labels: z.array(z.string()).optional(),
  device: z.string().optional(),
  address: z.string().optional(),
});

export const KeyboardSchema = z.object({
  workflow: z.string(),
  artifact: z.string(),
  type: z.enum(["zmk", "qmk"]),
  keymap: z.string().optional(),
  flash: FlashSchema.optional(),
});

export type Keyboard = z.infer<typeof KeyboardSchema>;
