import type { Metadata } from "next";
import Link from "next/link";

import GSTCalculator from "./GSTCalculator";

export const metadata: Metadata = {
  title: "GST Calculator - Add or Remove GST",

  description:
    "Free GST calculator to add GST, remove GST from an inclusive amount, and calculate GST amount, CGST and SGST.",

  alternates: {
    canonical: "/gst-calculator",
  },
};

export default function GSTCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">GST Calculator</h1>

      <p className="page-description">
        Add GST to an amount or remove GST from a GST-inclusive price using any
        tax rate.
      </p>

      <div className="mt-8">
        <GSTCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">How to calculate GST</h2>

        <p className="body-copy">
          To add GST, multiply the original amount by the GST percentage and
          divide by 100.
        </p>

        <div className="formula-box">
          GST amount = Original amount × GST rate ÷ 100
        </div>

        <div className="formula-box">
          Final amount = Original amount + GST amount
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">
          How to remove GST from an inclusive amount
        </h2>

        <p className="body-copy">
          If the price already includes GST, divide the inclusive amount by one
          plus the GST rate expressed as a decimal.
        </p>

        <div className="formula-box">
          Amount before GST = Inclusive amount ÷ (1 + GST rate ÷ 100)
        </div>

        <div className="formula-box">
          GST amount = Inclusive amount − Amount before GST
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">GST example</h2>

        <div className="example-box">
          <p>
            Suppose the original price is <strong>1,000</strong> and the GST
            rate is <strong>18%</strong>.
          </p>

          <p className="body-copy">GST amount = 1,000 × 18 ÷ 100 = 180</p>

          <p className="body-copy">Final amount = 1,000 + 180 = 1,180</p>

          <p className="mt-4 font-semibold">Final price including GST: 1,180</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">CGST and SGST example</h2>

        <p className="body-copy">
          When GST is split equally between CGST and SGST, each component is
          half of the total GST amount.
        </p>

        <div className="example-box">
          <p>Total GST: 180</p>
          <p className="mt-2">CGST: 90</p>
          <p className="mt-2">SGST: 90</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Frequently asked questions</h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="font-semibold">How do I add GST to a price?</h3>

            <p className="body-copy">
              Multiply the original price by the GST rate and divide by 100. Add
              the resulting GST amount to the original price.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">How do I remove GST from a price?</h3>

            <p className="body-copy">
              Divide the GST-inclusive price by one plus the GST rate expressed
              as a decimal. The result is the amount before GST.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">What is 18% GST on 1,000?</h3>

            <p className="body-copy">
              18% of 1,000 is 180, so the total price including GST is 1,180.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Can I use a custom GST rate?</h3>

            <p className="body-copy">
              Yes. Enter any percentage in the GST rate field instead of using
              one of the preset buttons.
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
              Calculate percentages and percentage changes.
            </p>
          </Link>

          <Link href="/discount-calculator" className="tool-link-card">
            <p className="tool-link-title">Discount Calculator</p>

            <p className="tool-link-description">
              Calculate sale price, savings, and discounts.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
