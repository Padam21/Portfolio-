import { z } from "zod";

/** Shared client/server contact schema. `company` is a honeypot — humans never see it. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Add your name — at least 2 characters.")
    .max(80, "Keep your name under 80 characters."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address, like name@studio.com."),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more — at least 10 characters.")
    .max(2000, "Keep the message under 2,000 characters."),
  // Honeypot: accept anything here — the route treats non-empty as a bot and
  // replies with a generic success (a schema failure would tip the bot off).
  company: z.string().optional().default(""),
  /** Epoch ms when the form mounted; submissions faster than 3s are bots. */
  startedAt: z.number().int().nonnegative(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "message", string>
>;

export function fieldErrorsFrom(
  error: z.ZodError<ContactInput>,
): ContactFieldErrors {
  const out: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if ((key === "name" || key === "email" || key === "message") && !out[key]) {
      out[key] = issue.message;
    }
  }
  return out;
}
