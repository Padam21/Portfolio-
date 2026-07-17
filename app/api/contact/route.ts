import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/contact/email";
import { clientKey, memoryRateLimiter } from "@/lib/contact/rate-limit";
import { contactSchema, fieldErrorsFrom } from "@/lib/contact/schema";

export const runtime = "nodejs";

const MIN_FILL_MS = 3000;

export async function POST(request: Request): Promise<NextResponse> {
  if (!memoryRateLimiter.check(clientKey(request))) {
    return NextResponse.json(
      { error: "Too many messages. Try again in an hour." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Check the highlighted fields.",
        fields: fieldErrorsFrom(parsed.error),
      },
      { status: 400 },
    );
  }

  // Bot traps: filled honeypot or an instant submit. Respond with a generic
  // success so automated senders learn nothing.
  const tooFast = Date.now() - parsed.data.startedAt < MIN_FILL_MS;
  if (parsed.data.company !== "" || tooFast) {
    return NextResponse.json({ ok: true });
  }

  try {
    await sendContactEmail(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("contact:", err);
    return NextResponse.json(
      { error: "The message could not be sent." },
      { status: 502 },
    );
  }
}
