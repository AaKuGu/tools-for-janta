import Link from "next/link";

import FAQSection from "@/components/FAQSection";
import { createPageMetadata } from "@/lib/metadata";
import LoanCalculator from "./LoanCalculator";

export const metadata = createPageMetadata({
  title: "Loan Calculator - Home, Car, Personal & Education Loan EMI",
  description:
    "Free loan calculator for home, car, personal, and education loans. Estimate EMI, total interest, total payment, and loan cost.",
  path: "/loan-calculator",
  noindex: true,
});

const loanFAQs = [
  {
    question:
      "How is a home or car loan EMI different from a personal loan EMI?",
    answer:
      "Home and car loans typically involve a down payment, so only the remaining amount is financed. Personal loans are usually unsecured with no down payment, so the full amount is financed. Education loans may be unsecured or secured depending on the lender, loan amount, and borrower profile.",
  },
  {
    question: "Does a larger down payment reduce my EMI?",
    answer:
      "Yes. A larger down payment lowers the loan principal, which directly reduces both your monthly EMI and the total interest paid over the loan tenure.",
  },
  {
    question: "Which loan type usually has the lowest interest rate?",
    answer:
      "Home loans often have lower rates than unsecured personal loans because they are secured against property, but actual rates vary by lender, borrower profile, loan amount, and market conditions. Some lenders may also require a margin contribution on education loans.",
  },
  {
    question: "Does this calculator include processing fees or insurance?",
    answer:
      "No. This calculator estimates EMI using the loan amount, interest rate, and tenure only. Processing fees, insurance, taxes, and other charges are not included.",
  },
];

export default function LoanCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Loan Calculator</h1>

      <p className="page-description">
        Calculate EMI, total interest, and total payment for home, car,
        personal, and education loans.
      </p>

      <div className="mt-8">
        <LoanCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">How is loan EMI calculated?</h2>

        <p className="body-copy">
          EMI stands for Equated Monthly Instalment. For loans that involve a
          down payment, such as home and car loans, the down payment is first
          subtracted from the total cost to get the loan principal.
        </p>

        <div className="formula-box">
          EMI = P × R × (1 + R)ⁿ ÷ ((1 + R)ⁿ − 1)
        </div>

        <p className="body-copy">
          Here, P is the loan principal (loan amount after down payment), R is
          the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the
          total number of monthly payments. When R is 0, EMI = P ÷ n.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Choosing the right loan tenure</h2>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-semibold">Shorter tenure</h3>

            <p className="body-copy">
              A shorter tenure increases the monthly EMI but reduces the total
              interest paid over the life of the loan.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Longer tenure</h3>

            <p className="body-copy">
              A longer tenure lowers the monthly EMI, making it easier on
              monthly cash flow, but increases the total interest paid overall.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Down payment</h3>

            <p className="body-copy">
              For home and car loans, a higher down payment reduces the loan
              principal, which lowers both the EMI and the total interest.
            </p>
          </div>
        </div>
      </section>

      <FAQSection items={loanFAQs} />

      <section className="section-divider">
        <h2 className="section-title">Related tools</h2>

        <div className="tool-grid tool-grid-2 mt-6">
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
