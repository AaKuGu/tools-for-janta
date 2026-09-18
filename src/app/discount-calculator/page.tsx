import type { Metadata } from "next";
import Link from "next/link";

import DiscountCalculator from "./DiscountCalculator";

export const metadata: Metadata = {
  title: "Discount Calculator - Calculate Sale Price & Savings",

  description:
    "Free discount calculator to calculate sale price, total savings, extra discounts, and tax after discount.",

  alternates: {
    canonical: "/discount-calculator",
  },
};

export default function DiscountCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Discount Calculator</h1>

      <p className="page-description">
        Calculate the final price after a discount, see how much you save, apply
        an extra discount, and optionally include tax.
      </p>

      <div className="mt-8">
        <DiscountCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">How to calculate a discount</h2>

        <p className="body-copy">
          Multiply the original price by the discount percentage and divide by
          100 to find the discount amount.
        </p>

        <div className="formula-box">
          Discount amount = Original price × Discount % ÷ 100
        </div>

        <div className="formula-box">
          Final price = Original price − Discount amount
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Discount example</h2>

        <div className="example-box">
          <p>
            Suppose a product costs <strong>2,000</strong> and has a{" "}
            <strong>25% discount</strong>.
          </p>

          <p className="body-copy">25% of 2,000 = 500</p>

          <p className="body-copy">2,000 − 500 = 1,500</p>

          <p className="mt-4 font-semibold">Final price: 1,500</p>

          <p className="mt-1 font-semibold">Savings: 500</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">How does an extra discount work?</h2>

        <p className="body-copy">
          Multiple discounts are usually applied one after another instead of
          simply being added together.
        </p>

        <div className="example-box">
          <p>Original price: 1,000</p>
          <p className="mt-2">After 20% discount: 800</p>
          <p className="mt-2">After another 10% discount: 720</p>

          <p className="mt-4 font-semibold">Effective discount: 28%</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Frequently asked questions</h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="font-semibold">How do I calculate 20% off?</h3>

            <p className="body-copy">
              Multiply the original price by 0.20 to find the discount amount,
              then subtract it from the original price.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">What is 25% off 2,000?</h3>

            <p className="body-copy">
              25% of 2,000 is 500, so the final price is 1,500.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Are two discounts added together?</h3>

            <p className="body-copy">
              Usually no. Sequential discounts are applied one after another to
              the already reduced price.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Is tax calculated before or after a discount?
            </h3>

            <p className="body-copy">
              Tax treatment depends on local rules. This calculator applies tax
              after the discount to estimate the final payable amount.
            </p>
          </div>
        </div>
      </section>

      <section className="section-divider">
        <h2 className="section-title">Related tools</h2>

        <div className="tool-grid tool-grid-2 mt-6">
          <Link href="/percentage-calculator" className="tool-link-card">
            <p className="tool-link-title">Percentage Calculator</p>

            <p className="tool-link-description">
              Calculate percentages, percentage change, and percentage
              difference.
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
