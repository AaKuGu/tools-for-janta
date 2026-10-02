import type { Metadata } from "next";

import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact ToolNull",

  description:
    "Contact ToolNull to report a problem, suggest a new tool, share feedback, or get in touch about our free online calculators and utilities.",

  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main>
      <section
        className="
          relative overflow-hidden
          bg-[linear-gradient(135deg,#fffdf7_0%,#fff8e7_55%,#f4fbf7_100%)]
          py-16 sm:py-20
        "
      >
        <div
          className="
            absolute -right-24 -top-24
            h-72 w-72 rounded-full
            bg-[var(--brand)] opacity-10 blur-3xl
          "
        />

        <div className="mx-auto max-w-[var(--site-width)] px-4">
          <div className="relative z-10 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[var(--brand)]" />

              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent-green)]">
                Contact
              </p>
            </div>

            <h1
              className="
                text-4xl font-extrabold leading-[1.08]
                tracking-[-0.04em]
                text-[var(--text-primary)]
                sm:text-5xl
              "
            >
              Something to tell us?
              <br />
              <span className="text-[var(--brand)]">
                We&apos;d like to hear it.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              Found a problem, have an idea for a new tool, or want to share
              feedback? Send us a message directly through WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--content-width)] px-4 py-16 sm:py-20">
        <ContactForm />

        <div className="mt-14 border-t border-[var(--border)] pt-10">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            What can you contact us about?
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="font-bold text-[var(--text-primary)]">
                Report a problem
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                Tell us if a calculator gives an unexpected result or something
                on the website is not working properly.
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="font-bold text-[var(--text-primary)]">
                Suggest a tool
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                Have a calculator or utility you would find useful? Send us the
                idea.
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="font-bold text-[var(--text-primary)]">
                Share feedback
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                Let us know what could make the website easier or more useful.
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="font-bold text-[var(--text-primary)]">
                Other questions
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                You can also contact us about general questions related to the
                website.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
