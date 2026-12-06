"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "error"; message: string };

// Sends the message to /api/contact, which emails it to Yasmin's Gmail.
export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus({ state: "error", message: json.error ?? "Something went wrong. Please try again." });
        return;
      }
      form.reset();
      setStatus({ state: "sent" });
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  const field =
    "w-full rounded-lg border-2 border-transparent bg-primary px-4 py-3 outline-none transition placeholder:text-ink-soft/70 focus:border-accent";
  const sending = status.state === "sending";

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5 rounded-2xl bg-secondary p-6 shadow-sm sm:p-8">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
          Name
        </label>
        <input id="name" name="name" required maxLength={100} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
          Email
        </label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
          Message
        </label>
        <textarea id="message" name="message" rows={5} required maxLength={5000} className={field} />
      </div>

      {/* Honeypot — hidden from people, bots tend to fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? "Sending…" : "Send message"}
      </button>

      <div aria-live="polite" className="min-h-6 text-center text-sm font-medium">
        {status.state === "sent" && (
          <p className="text-emerald-300">✓ Thank you! Your message has been sent — I&apos;ll get back to you soon.</p>
        )}
        {status.state === "error" && (
          <p className="text-red-300">
            {status.message}{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
