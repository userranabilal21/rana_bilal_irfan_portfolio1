import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .min(1, "An email address is required.")
    .email("Enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(4, "Add a short subject so I know what this is about.")
    .max(120, "Keep the subject under 120 characters."),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more — at least 20 characters.")
    .max(2000, "Keep the message under 2000 characters."),
  /** Honeypot field: must remain empty for legitimate submissions. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
