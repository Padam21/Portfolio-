import { Resend } from "resend";
import type { ContactInput } from "./schema";

/**
 * Sends the contact transmission via Resend. Env is read lazily so builds
 * and non-contact routes never require the key.
 */
export async function sendContactEmail(input: ContactInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    throw new Error(
      "Contact email is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.",
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: `Padam Gohel <${from}>`,
    to: [to],
    replyTo: input.email,
    subject: `Portfolio contact — ${input.name}`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      "",
      input.message,
    ].join("\n"),
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}
