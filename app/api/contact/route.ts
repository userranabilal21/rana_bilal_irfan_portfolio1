import { NextResponse } from "next/server";
import { personal } from "@/data/personal";
import { contactSchema } from "@/lib/validations";

/**
 * Contact form endpoint.
 *
 * Validates the payload again on the server (never trust the client), applies a
 * small in-memory rate limit, then delivers the message through the Resend
 * HTTP API. Delivery needs a `RESEND_API_KEY`; when it is missing the endpoint
 * answers 503 `not_configured` and the UI says so explicitly instead of
 * pretending the message was sent.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 500) {
    for (const [entry, times] of hits) {
      if (!times.some((time) => now - time < WINDOW_MS)) hits.delete(entry);
    }
  }

  return recent.length > MAX_PER_WINDOW;
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_request", message: "Malformed request body." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const isSpamTrap = parsed.error.issues.some(
      (issue) => issue.path[0] === "website",
    );
    if (isSpamTrap) {
      return NextResponse.json(
        {
          ok: false,
          code: "validation_failed",
          message: "Submission rejected.",
        },
        { status: 400 },
      );
    }
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        code: "validation_failed",
        message: "Some fields need attention.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      {
        ok: false,
        code: "rate_limited",
        message: "Too many messages from this network. Try again shortly.",
      },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || personal.email;

  if (!apiKey || !to) {
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        message:
          "Email delivery is not configured on this deployment. Set RESEND_API_KEY and CONTACT_TO_EMAIL.",
      },
      { status: 503 },
    );
  }
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio <onboarding@resend.dev>";

  const { name, email, subject, message } = parsed.data;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `New message from the portfolio contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`,
      }),
    });

    if (!response.ok) {
      console.error(`[contact] delivery failed with status ${response.status}`);
      return NextResponse.json(
        {
          ok: false,
          code: "delivery_failed",
          message: "The email service rejected the message.",
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error(
      "[contact] delivery request failed",
      error instanceof Error ? error.message : "unknown error",
    );
    return NextResponse.json(
      {
        ok: false,
        code: "delivery_failed",
        message: "The email service could not be reached.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
