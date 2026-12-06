import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <SectionHeading
        eyebrow="Say hello"
        title="Contact"
        description="Have a project in mind, a question, or just want to connect? Send me a message."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border-l-8 border-accent bg-secondary p-6 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-soft">Email</h2>
            <a href={`mailto:${site.email}`} className="mt-2 block text-lg font-semibold break-all hover:underline">
              {site.email}
            </a>
          </div>
          <div className="rounded-2xl bg-secondary p-6 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-soft">Location</h2>
            <p className="mt-2 text-lg font-semibold">{site.location}</p>
          </div>
          <div className="rounded-2xl bg-secondary p-6 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-soft">Find me online</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-semibold transition hover:bg-accent hover:text-primary"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ContactForm />
      </div>
    </>
  );
}
