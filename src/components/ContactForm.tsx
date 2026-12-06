"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

// No backend needed: the form opens the visitor's email app with the message pre-filled.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-lg border-2 border-transparent bg-primary px-4 py-3 outline-none transition focus:border-accent";

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl bg-secondary p-6 shadow-sm sm:p-8">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
          Name
        </label>
        <input id="name" name="name" required className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
          Email
        </label>
        <input id="email" name="email" type="email" required className={field} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
          Message
        </label>
        <textarea id="message" name="message" rows={5} required className={field} />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-primary transition hover:bg-accent/75"
      >
        Send message
      </button>
      {sent && (
        <p className="text-center text-sm text-ink-soft" role="status">
          Your email app should open with the message ready to send.
        </p>
      )}
    </form>
  );
}
