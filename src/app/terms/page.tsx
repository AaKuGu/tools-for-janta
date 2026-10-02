import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",

  description:
    "Read the ToolNull Terms of Use covering our free online calculators, utility tools, acceptable use, accuracy, third-party services, and limitations.",

  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <main>
      <section
        className="
          bg-[linear-gradient(135deg,#fffdf7_0%,#fff8e7_55%,#f4fbf7_100%)]
          py-14 sm:py-16
        "
      >
        <div className="mx-auto max-w-[var(--site-width)] px-4">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent-green)]">
              Legal
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl">
              Terms of Use
            </h1>

            <p className="mt-5 text-lg leading-8 text-[var(--text-secondary)]">
              These terms describe the conditions for using {siteConfig.name}
              and its calculators, utilities, and website content.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--content-width)] px-4 py-14 sm:py-16">
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Acceptance of these terms
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              By using {siteConfig.name}, you agree to these Terms of Use. If
              you do not agree with these terms, you should not use the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Use of our tools
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              Our calculators and utilities are provided for general
              informational and convenience purposes.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              You may use the tools for lawful personal or business purposes,
              provided your use does not damage, disrupt, misuse, or interfere
              with the website or its services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Accuracy of results
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We aim to make our calculators accurate and useful, but we do not
              guarantee that every result will always be complete, error-free,
              or suitable for every situation.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              You are responsible for verifying important calculations before
              relying on them for financial, legal, tax, medical, business, or
              other significant decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              No professional advice
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              Information and calculations provided by {siteConfig.name} do not
              constitute financial, legal, tax, medical, investment, or other
              professional advice.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              When necessary, consult a qualified professional before making
              decisions based on information obtained from the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Availability of the website
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We may modify, remove, add, suspend, or discontinue tools or other
              parts of the website at any time.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We do not guarantee uninterrupted availability of the website or
              any specific tool.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Intellectual property
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              Unless otherwise stated, the website design, original content,
              branding, and software created for {siteConfig.name} are owned by
              or licensed to the website operator.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              You may use the calculators normally through the website, but you
              may not copy, republish, sell, or redistribute substantial parts
              of the website without permission where applicable.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Third-party services and links
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              The website may contain links to or use services provided by third
              parties.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We are not responsible for the content, availability, privacy
              practices, or actions of third-party websites or services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Limitation of liability
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              To the extent permitted by applicable law, {siteConfig.name} and
              its operator will not be liable for losses or damages resulting
              from reliance on calculations, website content, service
              interruptions, or use of the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Prohibited use
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              You must not attempt to interfere with the website, bypass
              security protections, introduce malicious software, abuse the
              service, or use the website for unlawful activities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Changes to these terms
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We may update these Terms of Use from time to time. Continued use
              of the website after changes are published means you accept the
              updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Contact
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              If you have questions about these terms, you can contact us
              through the contact page.
            </p>

            <a
              href="/contact"
              className="mt-5 inline-flex font-semibold text-[var(--accent-green)] hover:text-[var(--brand)]"
            >
              Contact us →
            </a>
          </section>
        </div>
      </section>
    </main>
  );
}
