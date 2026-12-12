import Link from "next/link";

import FAQSection from "@/components/FAQSection";
import { createPageMetadata } from "@/lib/metadata";
import EMICalculator from "./EMICalculator";

export const metadata = createPageMetadata({
  title: "EMI Calculator - Calculate Monthly Loan EMI",
  description:
    "Free EMI calculator to estimate monthly loan EMI, total interest, total payment, and loan cost using loan amount, interest rate, and tenure.",
  path: "/emi-calculator",
  noindex: true,
});

const emiFAQs = [
  {
    question: "What is EMI?",
    answer:
      "EMI is the fixed monthly payment made toward repaying a loan, including both principal and interest.",
  },
  {
    question: "Does a longer loan tenure reduce EMI?",
    answer:
      "Usually yes. A longer tenure spreads repayment across more months, which lowers the monthly EMI but may increase the total interest paid.",
  },
  {
    question: "Can EMI be calculated with 0% interest?",
    answer:
      "Yes. With zero interest, the loan amount is simply divided by the number of monthly payments.",
  },
  {
    question: "Does this calculator include processing fees?",
    answer:
      "No. This calculator estimates EMI using the loan amount, interest rate, and tenure only. Processing fees, insurance, taxes, and other charges are not included.",
  },
];

export default function EMICalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">EMI Calculator</h1>

      <p className="page-description">
        Calculate your monthly loan EMI, total interest payable, and total
        repayment amount.
      </p>

      <div className="mt-8">
        <EMICalculator />
      </div>

      <section className="section">
        <h2 className="section-title">How is EMI calculated?</h2>

        <p className="body-copy">
          EMI stands for Equated Monthly Instalment. It is the fixed amount you
          pay every month toward a loan.
        </p>

        <div className="formula-box">
          EMI = P × R × (1 + R)ⁿ ÷ ((1 + R)ⁿ − 1)
        </div>

        <p className="body-copy">
          Here, P is the loan principal, R is the monthly interest rate, and n
          is the total number of monthly payments.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">EMI example</h2>

        <div className="example-box">
          <p>
            Suppose you borrow <strong>500,000</strong> at an annual interest
            rate of <strong>10%</strong> for <strong>5 years</strong>.
          </p>

          <p className="body-copy">The loan tenure is 60 months.</p>

          <p className="body-copy">
            Your monthly EMI will be approximately 10,624.
          </p>

          <p className="mt-4 font-semibold">
            Estimated monthly EMI: about 10,624
          </p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">What affects your EMI?</h2>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-semibold">Loan amount</h3>

            <p className="body-copy">
              A higher loan amount generally results in a higher monthly EMI,
              assuming the interest rate and tenure stay the same.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Interest rate</h3>

            <p className="body-copy">
              A higher interest rate increases the EMI and can also
              significantly increase the total interest paid over the loan
              period.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Loan tenure</h3>

            <p className="body-copy">
              A longer tenure usually lowers the monthly EMI because repayment
              is spread across more months. However, it may increase the total
              interest paid over the life of the loan.
            </p>
          </div>
        </div>
      </section>

      <FAQSection items={emiFAQs} />

      <section className="section-divider">
        <h2 className="section-title">Related tools</h2>

        <div className="tool-grid tool-grid-2 mt-6">
          <Link href="/loan-calculator" className="tool-link-card">
            <p className="tool-link-title">Loan Calculator</p>

            <p className="tool-link-description">
              Calculate EMI for home, car, personal, and education loans.
            </p>
          </Link>

          <Link href="/gst-calculator" className="tool-link-card">
            <p className="tool-link-title">GST Calculator</p>

            <p className="tool-link-description">
              Add or remove GST from any amount.
            </p>
          </Link>

          <Link href="/compound-interest-calculator" className="tool-link-card">
            <p className="tool-link-title">Compound Interest Calculator</p>

            <p className="tool-link-description">
              Calculate investment growth and total interest earned.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
