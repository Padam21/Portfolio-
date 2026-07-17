import type { ContactFieldErrors } from "./schema";

/**
 * Client-side mirror of the server's zod schema (lib/contact/schema.ts) —
 * plain checks so zod stays out of the browser bundle. Keep the rules and
 * messages in sync with the schema.
 */
export function validateContact(input: {
  name: string;
  email: string;
  message: string;
}): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) errors.name = "Add your name — at least 2 characters.";
  else if (name.length > 80)
    errors.name = "Keep your name under 80 characters.";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Enter a valid email address, like name@studio.com.";

  if (message.length < 10)
    errors.message = "Tell me a little more — at least 10 characters.";
  else if (message.length > 2000)
    errors.message = "Keep the message under 2,000 characters.";

  return errors;
}
