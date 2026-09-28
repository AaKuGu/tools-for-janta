import type { Metadata } from "next";
import Link from "next/link";

import FAQSection from "@/components/FAQSection";
import DiscountCalculator from "./DiscountCalculator";

export const metadata: Metadata = {
  title: "Discount Calculator - Calculate Sale Price & Savings",

  description:
    "Free discount calculator to calculate final sale price, discount amount, extra discounts, tax, and total savings.",

  alternates: {
    canonical: "/discount-calculator",
  },
};

const discountFAQs = [
  {
    question: "How do I calculate a discount?",
    answer:
      "Multiply the original price by the discount percentage and divide by 100. Subtract that discount amount from the original price to get the sale price.",
  },
  {
    question: "How do multiple discounts work?",
    answer:
      "Multiple discounts are usually applied one after another, not added together. For example, 20% off followed by 10% off is not the same as a single 30% discount.",
  },
  {
    question: "What is 20% off 1,000?",
    answer:
      "20% of 1,000 is 200, so the final price after the discount is 800.",
  },
  {
    question: "Is tax calculated before or after the discount?",
    answer:
      "In this calculator, tax is applied after the discounts. Actual tax rules may vary depending on the location and type of transaction.",
  },
];

export default function DiscountCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Discount Calculator</h1>

      <p className="page-description">
        Calculate the final sale price, discount amount, extra discount, tax,
        and total savings.
      </p>

      <div className="mt-8">
        <DiscountCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">How to calculate a discount</h2>

        <p className="body-copy">
          To calculate the discount amount, multiply the original price by the
          discount percentage and divide by 100.
        </p>

        <div className="formula-box">
          Discount amount = Original price × Discount percentage ÷ 100
        </div>

        <div className="formula-box">
          Sale price = Original price − Discount amount
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">How multiple discounts work</h2>

        <p className="body-copy">
          When two discounts are applied, the second discount is calculated from
          the already discounted price rather than from the original price.
        </p>

        <div className="formula-box">
          Price after first discount = Original price × (1 − Discount 1 ÷ 100)
        </div>

        <div className="formula-box">
          Final discounted price = Price after first discount × (1 − Discount 2
          ÷ 100)
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Discount example</h2>

        <div className="example-box">
          <p>
            Suppose an item costs <strong>1,000</strong> and has a{" "}
            <strong>20% discount</strong>.
          </p>

          <p className="body-copy">Discount amount = 1,000 × 20 ÷ 100 = 200</p>

          <p className="body-copy">Sale price = 1,000 − 200 = 800</p>

          <p className="mt-4 font-semibold">Final price: 800</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Example with an extra discount</h2>

        <div className="example-box">
          <p>
            Suppose an item costs <strong>1,000</strong>, has a{" "}
            <strong>20% discount</strong>, followed by an additional{" "}
            <strong>10% discount</strong>.
          </p>

          <p className="body-copy">
            Price after 20% discount = 1,000 − 200 = 800
          </p>

          <p className="body-copy">Extra discount = 800 × 10 ÷ 100 = 80</p>

          <p className="body-copy">Final price = 800 − 80 = 720</p>

          <p className="mt-4 font-semibold">
            Final price after both discounts: 720
          </p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">
          Difference between discount and total savings
        </h2>

        <p className="body-copy">
          The discount amount is the money saved from the main discount. If an
          extra discount is also applied, total savings include both discount
          amounts.
        </p>

        <p className="body-copy">
          Tax does not reduce the discount itself. It is added after the
          discounted price in this calculator.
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
