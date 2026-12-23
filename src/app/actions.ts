"use server";

import { Resend } from "resend";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { sayLong } from "@/lib/dates";
import { bookSchema, type BookInput, type FormResult } from "@/lib/forms";
import { planOf } from "@/lib/plan";
import { describe } from "@/lib/price";

const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;

/** `website` is a field people never see. Only bots fill it in. */
export async function bookVisit(input: BookInput & { website?: string }): Promise<FormResult> {
  if (input?.website) return { ok: true };
  const parsed = bookSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  if (isDemo) return { ok: true };

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, LEADS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !LEADS_EMAIL) {
    console.error("Email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }
  const v = parsed.data;
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: LEADS_EMAIL,
      subject: `Pool: ${v.name}, ${sayLong(v.day)}`.replace(/\s+/g, " "),
      text: [
        `Name: ${v.name}`,
        `Mobile: ${v.phone}`,
        `Address: ${v.street}`,
        `First visit: ${sayLong(v.day)}, ${site.booking.window}`,
        `Day they'd like after that: ${v.usual || "not picked"}`,
        `Their pool: ${v.pool ? describe(v.pool) : "not described"}`,
        "",
        planOf(v),
        "",
        "Nothing has been confirmed. Please text them back.",
        ...(v.gate === "code" ? ["There's a gate code. Get it by phone, never by email."] : []),
      ].join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error("Email failed:", error instanceof Error ? error.message : "unknown");
    return { ok: false, message: callUs };
  }
}
