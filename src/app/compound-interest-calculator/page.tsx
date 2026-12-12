import Link from "next/link";

import FAQSection from "@/components/FAQSection";
import { createPageMetadata } from "@/lib/metadata";
import CompoundInterestCalculator from "./CompoundInterestCalculator";

export const metadata = createPageMetadata({
  title: "Compound Interest Calculator - Final Amount & Interest Earned",
  description:
    "Free compound interest calculator. Enter principal, annual rate, duration, and compounding frequency to see the final amount and total interest earned.",
  path: "/compound-interest-calculator",
  noindex: true,
});

const compoundInterestFAQs = [
  {
    question: "What is compound interest?",
    answer:
      "Compound interest is interest calculated on the original principal plus the interest already added in earlier periods.",
  },
  {
    question: "How does compounding frequency affect growth?",
    answer:
      "For the same annual rate, more frequent compounding gives a slightly higher final amount because interest is added to the balance more often. The difference is usually small compared with the effect of rate and time.",
  },
  {
    question: "What happens at 0% interest?",
    answer:
      "No interest is earned, so the final amount equals the principal and the total interest is 0.",
  },
  {
    question: "Does this calculator include regular deposits, taxes, or fees?",
    answer:
      "No. It models a single starting principal with a fixed annual rate. Additional deposits, withdrawals, taxes, fees, and inflation are not included.",
  },
  {
    question: "Is this the same as an EMI or loan calculator?",
    answer:
      "No. This calculator estimates growth of a deposit or investment at a fixed rate. Use the Loan Calculator or EMI Calculator for loan repayments.",
  },
];

export default function CompoundInterestCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Compound Interest Calculator</h1>

      <p className="page-description">
        Calculate the final amount and total interest earned on a principal at a
        fixed annual rate, with your choice of compounding frequency.
      </p>

      <div className="mt-8">
        <CompoundInterestCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">What is compound interest?</h2>

        <p className="body-copy">
          Compound interest is interest earned on both the original principal
          and the interest that has already been added to the balance. Each
          compounding period starts from a larger balance than the one before,
          so growth accelerates over time.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Compound interest formula</h2>

        <div className="formula-box">A = P × (1 + r/n)^(n×t)</div>

        <p className="body-copy">
          A is the final amount, P is the principal, r is the annual interest
          rate as a decimal (10% = 0.10), n is the number of compounding periods
          per year, and t is the duration in years. Total interest is A − P.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">How compounding frequency affects growth</h2>

        <p className="body-copy">
          The annual rate stays the same, but a higher n adds interest to the
          balance more often. For 100,000 at 8% over 10 years, annual
          compounding gives about 215,892.50, quarterly about 220,803.97,
          monthly about 221,964.02, and daily about 222,534.58. Moving from
          annual to daily compounding adds roughly 3% here, while changing the
          rate or duration has a much larger effect.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Compound vs simple interest</h2>

        <p className="body-copy">
          Simple interest is calculated only on the original principal:
          A = P × (1 + r × t). For 100,000 at 8% over 10 years, simple interest
          gives 180,000, while annual compounding gives about 215,892.50. The
          gap widens the longer the money stays invested.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Compound interest example</h2>

        <div className="example-box">
          <p>
            Suppose you invest <strong>10,000</strong> at <strong>10%</strong>{" "}
            per year for <strong>2 years</strong>, compounded{" "}
            <strong>annually</strong>.
          </p>

          <p className="body-copy">Year 1: 10,000 × 1.10 = 11,000</p>

          <p className="body-copy">Year 2: 11,000 × 1.10 = 12,100</p>

          <p className="mt-4 font-semibold">
            Final amount: 12,100, including 2,100 in interest.
          </p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Common uses</h2>

        <ul className="body-copy list-disc space-y-2 pl-6">
          <li>Estimating growth of a fixed deposit or savings balance.</li>
          <li>Comparing how different compounding frequencies change a result.</li>
          <li>Understanding how time affects the same starting amount.</li>
          <li>Seeing how interest compounds on a debt that is left unpaid.</li>
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">Assumptions and limitations</h2>

        <ul className="body-copy list-disc space-y-2 pl-6">
          <li>The annual rate is fixed for the whole duration.</li>
          <li>Interest compounds at the chosen frequency; daily uses 365 periods per year.</li>
          <li>
            Decimal durations are applied directly in the exponent n × t, so a
            period that is not complete is treated proportionally.
          </li>
          <li>
            Deposits, withdrawals, taxes, fees, and inflation are not included.
          </li>
          <li>
            Results are estimates, not guarantees of investment returns. Actual
            products may use different compounding conventions.
          </li>
          <li>
            Principal must be above 0, the rate cannot be negative, and
            duration must be above 0. Very large inputs or results that cannot
            be calculated accurately are rejected instead of shown.
          </li>
        </ul>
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
