import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject (at least 3 characters).")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(4000, "Message must be 4000 characters or fewer."),
  website: z.string().optional(), // honeypot
});

// Lightweight per-instance rate limiter (5 requests per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBucket = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBucket.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBucket.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBucket.set(ip, timestamps);
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many messages sent recently. Please wait a few minutes or email satwikabehara99@gmail.com directly.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || "Please check your form inputs.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot triggered — silently accept without sending email
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you for reaching out.",
      });
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (
      !apiKey ||
      apiKey === "re_your_resend_api_key" ||
      apiKey === "YOUR_ACTUAL_RESEND_API_KEY"
    ) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          error:
            "Online message delivery is currently unavailable. Please email satwikabehara99@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || "satwikabehara99@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

    const resend = new Resend(apiKey);
    const { fullName, email, subject, message } = parsed.data;

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject}`,
      text: `New message from ${fullName} (${email})\n\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111318; max-width: 600px;">
          <h2 style="margin-bottom: 8px;">New Portfolio Contact Message</h2>
          <p style="margin: 0 0 16px; color: #4a5160;">Sent via Behara Satwika Developer Portfolio</p>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <tr><td style="padding: 6px 0; font-weight: 600;">From:</td><td>${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: 600;">Email:</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 6px 0; font-weight: 600;">Subject:</td><td>${escapeHtml(subject)}</td></tr>
          </table>
          <div style="padding: 16px; background: #f6f7f9; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please try again or email satwikabehara99@gmail.com directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: data?.id,
      message: "Your message has been delivered to Behara Satwika. Thank you for reaching out!",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected server error occurred. Please email satwikabehara99@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
