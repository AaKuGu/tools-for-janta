import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${siteConfig.name}`,

  description:
    "Learn more about ToolsForJanta, a collection of free online calculators and everyday utility tools designed to be simple, fast, and easy to use.",

  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main>
      {/* HERO */}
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

        <div
          className="
            absolute -bottom-24 left-[15%]
            h-64 w-64 rounded-full
            bg-[var(--accent-green)] opacity-10 blur-3xl
          "
        />

        <div className="mx-auto max-w-[var(--site-width)] px-4">
          <div className="relative z-10 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[var(--brand)]" />

              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent-green)]">
                About us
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
              Useful tools.
              <br />
              <span className="text-[var(--brand)]">
                Without the unnecessary stuff.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              {siteConfig.name} is a collection of free online calculators and
              everyday utilities built to give you quick answers without
              signups, complicated interfaces, or unnecessary steps.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-[var(--content-width)] px-4 py-16 sm:py-20">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-green)]">
            What we do
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Simple tools for everyday questions
          </h2>

          <p className="mt-5 leading-8 text-[var(--text-secondary)]">
            Sometimes you just need an answer quickly. You should not have to
            create an account, download an app, or navigate through a cluttered
            website just to calculate a percentage, check an EMI, work out a
            discount, or find your exact age.
          </p>

          <p className="mt-4 leading-8 text-[var(--text-secondary)]">
            That is why our tools are designed around a simple idea: enter what
            you know, get the result, and move on.
          </p>
        </div>

        <div className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-green)]">
            Our approach
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Built to be useful first
          </h2>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <span className="text-sm font-bold text-[var(--brand)]">01</span>

              <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                Fast
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                Tools are designed to give you results immediately with as few
                steps as possible.
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <span className="text-sm font-bold text-[var(--brand)]">02</span>

              <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                Simple
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                Clear inputs, straightforward results, and no unnecessary
                complexity.
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <span className="text-sm font-bold text-[var(--brand)]">03</span>

              <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                Accessible
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                Our tools are free to use and designed to work well across
                desktop and mobile devices.
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <span className="text-sm font-bold text-[var(--brand)]">04</span>

              <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                Practical
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                We focus on tools people genuinely need for common calculations
                and everyday tasks.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-green)]">
            Growing library
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            More useful tools over time
          </h2>

          <p className="mt-5 leading-8 text-[var(--text-secondary)]">
            {siteConfig.name} is continuously growing. We are building
            calculators, finance tools, date and time utilities, converters,
            text tools, and other simple utilities that can make common tasks
            easier.
          </p>

          <p className="mt-4 leading-8 text-[var(--text-secondary)]">
            We also improve existing tools based on usability, accuracy, and
            feedback.
          </p>
        </div>

        <div className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-green)]">
            Important note
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Helpful calculations, not professional advice
          </h2>

          <p className="mt-5 leading-8 text-[var(--text-secondary)]">
            Our tools are provided for general informational and convenience
            purposes. Results should not be treated as financial, legal, tax,
            medical, or other professional advice.
          </p>

          <p className="mt-4 leading-8 text-[var(--text-secondary)]">
            For decisions where accuracy has important financial, legal, or
            personal consequences, you should verify the result and consult an
            appropriate professional when necessary.
          </p>
        </div>

        <div className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-green)]">
            Feedback
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Found a problem or have a tool idea?
          </h2>

          <p className="mt-5 leading-8 text-[var(--text-secondary)]">
            If you notice an issue, have a suggestion, or want to recommend a
            useful tool, you can get in touch through our contact page.
          </p>

          <a
            href="/contact"
            className="
              group relative mt-7 inline-flex overflow-hidden
              bg-[var(--brand)]
              px-6 py-3.5
              text-sm font-bold uppercase
              tracking-[0.05em]
              text-white
            "
          >
            <span
              className="
                absolute inset-0
                -translate-x-full
                bg-[var(--accent-green)]
                transition-transform duration-300 ease-out
                group-hover:translate-x-0
              "
            />

            <span className="relative z-10 flex items-center gap-3 text-white">
              Contact us
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
