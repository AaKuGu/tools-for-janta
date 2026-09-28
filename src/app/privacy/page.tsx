import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",

  description: `Privacy Policy for ${siteConfig.name}, including information about data collection, analytics, cookies, and third-party services.`,

  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>

            <p className="mt-5 text-lg leading-8 text-[var(--text-secondary)]">
              This policy explains how {siteConfig.name} handles information
              when you use our website and online tools.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--content-width)] px-4 py-14 sm:py-16">
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Information we collect
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              Most tools on {siteConfig.name} are designed to work directly in
              your browser. Values you enter into calculators are generally
              processed locally and are not intentionally sent to our servers
              unless a specific feature clearly requires it.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We may collect basic technical information such as browser type,
              device type, referring pages, pages visited, approximate location,
              and other usage information through analytics or hosting services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Analytics
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We may use analytics services to understand how visitors use the
              website, which tools are useful, and where improvements are
              needed.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              Analytics providers may collect technical and usage information
              using cookies or similar technologies according to their own
              privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Cookies
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              The website itself may use cookies or similar technologies for
              essential functionality, analytics, preferences, or advertising.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              You can control or delete cookies through your browser settings.
              Disabling certain cookies may affect some features of the site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Advertising
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We may display advertisements on the website in the future.
              Advertising partners may use cookies or similar technologies to
              show, measure, or personalize ads.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              Third-party advertising services operate under their own privacy
              policies, and we do not control how those providers process data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Contact messages
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              If you contact us through WhatsApp or another communication
              method, the information you provide is handled through that
              service and may be subject to its privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Third-party services
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              {siteConfig.name} may rely on third-party services for hosting,
              analytics, advertising, communication, or other website
              functionality.
            </p>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              These services may process information independently under their
              own terms and privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Data security
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We take reasonable steps to keep the website secure. However, no
              internet transmission or online system can be guaranteed to be
              completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Changes to this policy
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              We may update this Privacy Policy when the website, tools, or
              third-party services change. The latest version will always be
              published on this page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Contact
            </h2>

            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
              If you have questions about this Privacy Policy, you can contact
              us through the contact page.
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
