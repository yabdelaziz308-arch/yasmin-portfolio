import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <SectionHeading
        title="Contact"
        description="Have a project in mind, a question, or just want to connect? Send me a message."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        {/* contact details as one plain list, not a card per fact */}
        <dl className="divide-y divide-white/10 self-start border-y border-white/10">
          <div className="py-5">
            <dt className="text-sm font-medium text-ink-soft">Email</dt>
            <dd className="mt-1">
              <a
                href={`mailto:${site.email}`}
                className="text-lg font-semibold underline-offset-4 hover:underline hover:decoration-glow"
              >
                {site.email}
              </a>
            </dd>
          </div>
          <div className="py-5">
            <dt className="text-sm font-medium text-ink-soft">Location</dt>
            <dd className="mt-1 text-lg font-semibold">{site.location}</dd>
          </div>
          <div className="py-5">
            <dt className="text-sm font-medium text-ink-soft">Online</dt>
            <dd className="mt-1 flex flex-wrap gap-x-6 gap-y-1 text-lg font-semibold">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline hover:decoration-glow"
                >
                  {s.label} <span aria-hidden>↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </dd>
          </div>
        </dl>

        <ContactForm />
      </div>
    </>
  );
}
