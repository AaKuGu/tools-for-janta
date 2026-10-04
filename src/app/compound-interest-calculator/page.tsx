import Link from "next/link";

import FAQSection from "@/components/FAQSection";
import { createPageMetadata } from "@/lib/metadata";
import CompoundInterestCalculator from "./CompoundInterestCalculator";

export const metadata = createPageMetadata({
  title: "Compound Interest Calculator - Growth, Interest & Contributions",
  description:
    "Free compound interest calculator to calculate final amount, total interest earned, and growth of your investment with annual, quarterly, monthly, or daily compounding.",
  path: "/compound-interest-calculator",
});

const compoundInterestFAQs = [
  {
    question: "What is compound interest?",
    answer:
      "Compound interest is interest calculated on both the original principal and the interest already earned.",
  },
  {
    question: "How does compounding frequency affect growth?",
    answer:
      "More frequent compounding generally produces slightly more growth because interest is added to the balance more often.",
  },
  {
    question: "What does the optional contribution field do?",
    answer:
      "It adds a fixed amount at the end of each compounding period. If monthly compounding is selected, the contribution is added monthly.",
  },
  {
    question: "Is this the same as an EMI or loan calculator?",
    answer:
      "No. This calculator estimates investment or deposit growth. Use the Loan Calculator or EMI Calculator for loan repayments.",
  },
];

export default function CompoundInterestCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Compound Interest Calculator</h1>

      <p className="page-description">
        Calculate how your investment grows with compound interest, including
        total interest earned and optional periodic contributions.
      </p>

      <div className="mt-8">
        <CompoundInterestCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">How is compound interest calculated?</h2>

        <p className="body-copy">
          Compound interest grows an investment faster than simple interest
          because interest is earned on both the principal and the interest
          already accumulated.
        </p>

        <div className="formula-box">
          A = P × (1 + r/n)^(n×t)
        </div>

        <p className="body-copy">
          Here, A is the final amount, P is the principal, r is the annual
          interest rate, n is the number of times interest compounds per year,
          and t is the duration in years. C is the contribution made at the
          end of each compounding period. If you add a regular contribution
          each period, it is added on top of this growth.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Compound interest example</h2>

        <div className="example-box">
          <p>
            Suppose you invest <strong>100,000</strong> at an annual interest
            rate of <strong>8%</strong>, compounded <strong>monthly</strong>,
            for <strong>10 years</strong>, with no extra contributions.
          </p>

          <p className="body-copy">
            The investment compounds 12 times a year for 10 years, which is
            120 total periods.
          </p>

          <p className="mt-4 font-semibold">
            Final amount: about 221,964.02, including about 121,964.02 in
            interest.
          </p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">What affects your final amount?</h2>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-semibold">Interest rate</h3>

            <p className="body-copy">
              A higher annual interest rate compounds into significantly more
              growth over longer durations.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Compounding frequency</h3>

            <p className="body-copy">
              Compounding more often, such as monthly or daily instead of
              annually, slightly increases the final amount for the same
              nominal rate.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Duration</h3>

            <p className="body-copy">
              Compound interest benefits strongly from time. Longer durations
              allow interest to compound on itself many more times.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Regular contributions</h3>

            <p className="body-copy">
              Adding a fixed amount every compounding period, such as a
              monthly deposit, can substantially increase the final amount
              compared to a one-time investment alone.
            </p>
          </div>
        </div>
      </section>

      <FAQSection items={compoundInterestFAQs} />

      <section className="section-divider">
        <h2 className="section-title">Related tools</h2>

        <div className="tool-grid tool-grid-2 mt-6">
          <Link href="/loan-calculator" className="tool-link-card">
            <p className="tool-link-title">Loan Calculator</p>

            <p className="tool-link-description">
              Calculate EMI for home, car, personal, and education loans.
            </p>
          </Link>

          <Link href="/emi-calculator" className="tool-link-card">
            <p className="tool-link-title">EMI Calculator</p>

            <p className="tool-link-description">
              Calculate monthly loan EMI and total interest.
            </p>
          </Link>

          <Link href="/percentage-calculator" className="tool-link-card">
            <p className="tool-link-title">Percentage Calculator</p>

            <p className="tool-link-description">
              Calculate percentages and percentage changes.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
