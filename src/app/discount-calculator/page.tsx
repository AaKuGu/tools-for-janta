import Link from "next/link";

import FAQSection from "@/components/FAQSection";
import { createPageMetadata } from "@/lib/metadata";
import DiscountCalculator from "./DiscountCalculator";

export const metadata = createPageMetadata({
  title: "Discount Calculator - Calculate Sale Price & Savings",
  description:
    "Free discount calculator to calculate final price, savings, and effective discount using percentage or fixed-amount discounts.",
  path: "/discount-calculator",
  noindex: true,
});

const discountFAQs = [
  {
    question: "How do I calculate a percentage discount?",
    answer:
      "Multiply the original price by the discount percentage and divide by 100. Subtract that discount amount from the original price to get the final price.",
  },
  {
    question: "How do I calculate a fixed discount?",
    answer:
      "Subtract the fixed discount amount directly from the original price. For example, 200 off 1,000 gives a final price of 800.",
  },
  {
    question: "What is 20% off 1,000?",
    answer:
      "20% of 1,000 is 200, so the final price after the discount is 800.",
  },
  {
    question: "What is an effective discount?",
    answer:
      "Effective discount shows how much of the original price you actually saved, expressed as a percentage.",
  },
];

export default function DiscountCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Discount Calculator</h1>

      <p className="page-description">
        Calculate the final price, total savings, and effective discount using
        either a percentage discount or a fixed discount amount.
      </p>

      <div className="mt-8">
        <DiscountCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">
          How to calculate a percentage discount
        </h2>

        <p className="body-copy">
          To calculate a percentage discount, multiply the original price by the
          discount percentage and divide by 100.
        </p>

        <div className="formula-box">
          Discount amount = Original price × Discount percentage ÷ 100
        </div>

        <div className="formula-box">
          Final price = Original price − Discount amount
        </div>
        <p className="body-copy">
          Enter non-negative prices and discount amounts. A discount cannot
          reduce the final price below zero, so savings are capped at the
          original price.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">How to calculate a fixed discount</h2>

        <p className="body-copy">
          A fixed discount is a specific amount that is subtracted directly from
          the original price.
        </p>

        <div className="formula-box">
          Final price = Original price − Fixed discount
        </div>

        <p className="body-copy">
          For example, if an item costs 1,000 and the fixed discount is 200, the
          final price is 800.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Percentage discount example</h2>

        <div className="example-box">
          <p>
            Suppose an item costs <strong>1,000</strong> and has a{" "}
            <strong>20% discount</strong>.
          </p>

          <p className="body-copy">Discount amount = 1,000 × 20 ÷ 100 = 200</p>

          <p className="body-copy">Final price = 1,000 − 200 = 800</p>

          <p className="mt-4 font-semibold">You save 200 and pay 800.</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Fixed discount example</h2>

        <div className="example-box">
          <p>
            Suppose an item costs <strong>1,500</strong> and you receive a fixed
            discount of <strong>300</strong>.
          </p>

          <p className="body-copy">Final price = 1,500 − 300 = 1,200</p>

          <p className="mt-4 font-semibold">You save 300 and pay 1,200.</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">What is effective discount?</h2>

        <p className="body-copy">
          Effective discount tells you what percentage of the original price you
          actually saved.
        </p>

        <div className="formula-box">
          Effective discount = Savings ÷ Original price × 100
        </div>

        <p className="body-copy">
          This is especially useful when you use a fixed discount amount and
          want to know its equivalent percentage.
        </p>
      </section>

      <FAQSection items={discountFAQs} />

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

          <Link href="/gst-calculator" className="tool-link-card">
            <p className="tool-link-title">GST Calculator</p>

            <p className="tool-link-description">
              Add or remove GST from any amount.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
