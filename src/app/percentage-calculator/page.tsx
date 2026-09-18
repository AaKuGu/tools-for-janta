import type { Metadata } from "next";
import Link from "next/link";

import PercentageCalculator from "./PercentageCalculator";

export const metadata: Metadata = {
  title: "Percentage Calculator - Percentage, Increase & Difference",

  description:
    "Free percentage calculator for finding percentages, percentage increase or decrease, percentage difference, and what percent one number is of another.",

  alternates: {
    canonical: "/percentage-calculator",
  },
};

export default function PercentageCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Percentage Calculator</h1>

      <p className="page-description">
        Calculate percentages, percentage change, percentage difference, and
        what percentage one number is of another.
      </p>

      <div className="mt-8">
        <PercentageCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">Percentage calculator formulas</h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="section-subtitle">What is X% of Y?</h3>

            <p className="body-copy">
              Divide the percentage by 100 and multiply it by the number.
            </p>

            <div className="formula-box">Result = (X ÷ 100) × Y</div>
          </div>

          <div>
            <h3 className="section-subtitle">X is what percent of Y?</h3>

            <p className="body-copy">
              Divide X by Y and multiply the result by 100.
            </p>

            <div className="formula-box">Percentage = (X ÷ Y) × 100</div>
          </div>

          <div>
            <h3 className="section-subtitle">
              Percentage increase or decrease
            </h3>

            <p className="body-copy">
              Subtract the original value from the new value, divide by the
              original value, then multiply by 100.
            </p>

            <div className="formula-box">
              Percentage change = ((New − Original) ÷ Original) × 100
            </div>
          </div>

          <div>
            <h3 className="section-subtitle">Percentage difference</h3>

            <p className="body-copy">
              Percentage difference compares two values using their average as
              the reference point.
            </p>

            <div className="formula-box">
              Percentage difference = |A − B| ÷ ((|A| + |B|) ÷ 2) × 100
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Percentage examples</h2>

        <div className="tool-grid tool-grid-2 mt-6">
          <div className="example-box">
            <h3 className="font-semibold">What is 20% of 500?</h3>
            <p className="body-copy">20 ÷ 100 × 500 = 100</p>
            <p className="mt-3 font-semibold">Answer: 100</p>
          </div>

          <div className="example-box">
            <h3 className="font-semibold">50 is what percent of 200?</h3>

            <p className="body-copy">50 ÷ 200 × 100 = 25%</p>
            <p className="mt-3 font-semibold">Answer: 25%</p>
          </div>

          <div className="example-box">
            <h3 className="font-semibold">100 increased to 125</h3>

            <p className="body-copy">(125 − 100) ÷ 100 × 100 = 25%</p>

            <p className="mt-3 font-semibold">Answer: 25% increase</p>
          </div>

          <div className="example-box">
            <h3 className="font-semibold">Difference between 100 and 120</h3>

            <p className="body-copy">20 ÷ 110 × 100 ≈ 18.18%</p>

            <p className="mt-3 font-semibold">Answer: about 18.18%</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Frequently asked questions</h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="font-semibold">How do I calculate 10% quickly?</h3>

            <p className="body-copy">
              Divide the number by 10. For example, 10% of 450 is 45.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              What is the difference between percentage change and percentage
              difference?
            </h3>

            <p className="body-copy">
              Percentage change is used when there is an original value and a
              new value. Percentage difference is used when comparing two values
              without treating either one as the starting value.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Can a percentage be greater than 100%?
            </h3>

            <p className="body-copy">
              Yes. For example, 150% of 100 equals 150.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Why can't percentage change use zero as the original value?
            </h3>

            <p className="body-copy">
              The percentage change formula divides by the original value, so
              percentage change is undefined when the original value is zero.
            </p>
          </div>
        </div>
      </section>

      <section className="section-divider">
        <h2 className="section-title">Related tools</h2>

        <div className="tool-grid tool-grid-2 mt-6">
          <Link href="/discount-calculator" className="tool-link-card">
            <p className="tool-link-title">Discount Calculator</p>

            <p className="tool-link-description">
              Calculate final prices, discounts, and total savings.
            </p>
          </Link>

          <Link href="/age-calculator" className="tool-link-card">
            <p className="tool-link-title">Age Calculator</p>

            <p className="tool-link-description">
              Calculate exact age in years, months, and days.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
