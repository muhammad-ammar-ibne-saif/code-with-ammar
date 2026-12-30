"use server";

import { createHash } from "node:crypto";
import { site } from "@/content/site";
import { check, compose, type FormState, readForm } from "@/lib/contact";

/**
 * Emails the message through Resend. Without RESEND_API_KEY, or if sending fails,
 * the visitor gets the same message ready to send from their own email app.
 */
export async function sendMessage(_previous: FormState, form: FormData): Promise<FormState> {
  // Hidden field: people never fill it, simple bots do.
  if (form.get("website")) return { status: "sent" };

  const fields = readForm(form);
  const errors = check(fields);
  if (Object.keys(errors).length) return { status: "invalid", errors, fields };

  const { subject, body } = compose(fields);
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const key = process.env.RESEND_API_KEY;
  if (!key) return { status: "unsent", fields, mailto };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // A double click sends one email.
        "Idempotency-Key": createHash("sha256").update(subject + body).digest("hex"),
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO ?? site.email],
        reply_to: [fields.email],
        subject,
        text: body,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return { status: "sent" };
    console.error("Contact email failed:", response.status, await response.text());
  } catch (error) {
    console.error("Contact email failed:", error);
  }
  return { status: "unsent", fields, mailto };
}
