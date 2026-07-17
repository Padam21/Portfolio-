"use client";

import { useRef, useState } from "react";
import { ObservatoryIcon } from "@/components/observatory/icons/ObservatoryIcon";
import { UnderlineInput, UnderlineTextarea } from "@/components/ui/fields";
import type { ContactFieldErrors } from "@/lib/contact/schema";
import { validateContact } from "@/lib/contact/validate";

type Status = "idle" | "sending" | "sent" | "failed";

/** Contact form: shared-schema validation, honeypot, quiet success state. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const startedAt = useRef(Date.now());

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      company: String(data.get("company") ?? ""),
      startedAt: startedAt.current,
    };

    const fieldErrors = validateContact(payload);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div
        className="flex flex-col items-center gap-5 text-center"
        role="status"
      >
        <svg viewBox="-20 -20 40 40" width={64} height={64} aria-hidden="true">
          <circle
            r={18}
            fill="none"
            stroke="var(--color-signal)"
            strokeWidth="var(--stroke-base)"
            strokeDasharray="0.4 3"
            strokeLinecap="round"
          />
          <path
            d="M-6 0l4 4 8-8"
            fill="none"
            stroke="var(--color-cream)"
            strokeWidth="var(--stroke-emphasis)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="obs-label text-cream">Transmission received</p>
        <p className="text-gray-warm text-sm">
          Thanks for reaching out — I&apos;ll reply to your email soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full flex-col gap-4">
      <UnhoneyedFields errors={errors} />
      <div
        aria-live="polite"
        className="obs-micro text-signal-text min-h-4 normal-case"
      >
        {status === "failed" &&
          "The message could not be sent. Email me directly instead — the address is on the left."}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="obs-label group text-cream hover:text-gray-warm disabled:text-gray-deep mt-2 inline-flex items-center gap-3 self-start transition-colors duration-300"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <ObservatoryIcon
          name="arrow-right"
          size={16}
          className="text-signal transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
        />
      </button>
    </form>
  );
}

function UnhoneyedFields({ errors }: { errors: ContactFieldErrors }) {
  return (
    <>
      <UnderlineInput
        id="contact-name"
        name="name"
        label="Name"
        autoComplete="name"
        error={errors.name}
        required
      />
      <UnderlineInput
        id="contact-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        error={errors.email}
        required
      />
      <UnderlineTextarea
        id="contact-message"
        name="message"
        label="Message"
        rows={4}
        error={errors.message}
        required
      />
      {/* Honeypot — hidden from humans and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
    </>
  );
}
