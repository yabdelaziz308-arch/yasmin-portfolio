import { NextResponse } from "next/server";
import { Resend } from "resend";

/**
 * POST /api/contact
 * Receives the portfolio contact form and emails it to Yasmin's Gmail via Resend.
 *
 * Environment variables (see .env.example):
 *   RESEND_API_KEY  API key from https://resend.com/api-keys            (required)
 *   CONTACT_TO      where messages are delivered                         (required)
 *   CONTACT_FROM    sender; defaults to Resend's shared test sender, which can
 *                   only deliver to the email address the Resend account uses.
 *                   After verifying your own domain in Resend, set e.g.
 *                   "Portfolio <contact@yourdomain.com>".
 */

const DEFAULT_FROM = "Portfolio Contact <onboarding@resend.dev>";

export const runtime = "nodejs";

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort rate limit: 5 messages per IP per 10 minutes (per server instance).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

function fail(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail(400, "Invalid request.");
  }

  const { name, email, message, website } = (body ?? {}) as Record<string, unknown>;

  // Honeypot: real visitors never see or fill the "website" field; bots do.
  // Pretend success so bots don't retry.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return fail(400, "Please fill in your name, email and message.");
  }

  // Collapse whitespace in single-line fields (also blocks header injection).
  const cleanName = name.replace(/\s+/g, " ").trim();
  const cleanEmail = email.replace(/\s+/g, "").trim();
  const cleanMessage = message.trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return fail(400, "Please fill in your name, email and message.");
  }
  if (
    cleanName.length > LIMITS.name ||
    cleanEmail.length > LIMITS.email ||
    cleanMessage.length > LIMITS.message
  ) {
    return fail(400, "Your message is too long.");
  }
  if (!EMAIL_RE.test(cleanEmail)) {
    return fail(400, "Please enter a valid email address.");
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return fail(429, "Too many messages. Please try again in a few minutes.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM || DEFAULT_FROM;
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY / CONTACT_TO are not set");
    return fail(500, "The contact form isn't set up yet. Please email me directly.");
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: cleanEmail,
      subject: `New portfolio message from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.5;color:#1a1a1a">
          <h2 style="margin:0 0 12px">New message from your portfolio</h2>
          <p style="margin:0"><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
          <p style="margin:0 0 16px"><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
          <div style="padding:12px 16px;background:#f2f2f2;border-left:4px solid #000;white-space:pre-wrap">${escapeHtml(cleanMessage)}</div>
          <p style="margin-top:16px;color:#666;font-size:13px">Reply to this email to answer ${escapeHtml(cleanName)} directly.</p>
        </div>`,
    });
    if (error) {
      console.error("[contact] Resend rejected the email:", error);
      return fail(502, "Sorry, your message couldn't be sent. Please email me directly.");
    }
  } catch (err) {
    console.error("[contact] sending failed:", err);
    return fail(502, "Sorry, your message couldn't be sent. Please email me directly.");
  }

  return NextResponse.json({ ok: true });
}
