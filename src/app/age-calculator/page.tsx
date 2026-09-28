import type { Metadata } from "next";
import Link from "next/link";

import FAQSection from "@/components/FAQSection";
import AgeCalculator from "./AgeCalculator";

export const metadata: Metadata = {
  title: "Age Calculator - Calculate Exact Age",

  description:
    "Free age calculator to calculate exact age in years, months, and days, along with total days, weeks, months, and time until the next birthday.",

  alternates: {
    canonical: "/age-calculator",
  },
};

const ageFAQs = [
  {
    question: "How is exact age calculated?",
    answer:
      "Exact age is calculated by comparing your date of birth with the selected target date and accounting for completed years, months, and days.",
  },
  {
    question: "Can I calculate age on a past or future date?",
    answer:
      "Yes. You can choose a target date other than today to calculate your age on a specific past or future date.",
  },
  {
    question: "What does total age in days mean?",
    answer:
      "Total age in days is the number of calendar days between the date of birth and the selected target date.",
  },
  {
    question: "How are leap years handled?",
    answer:
      "The calculator uses calendar dates when calculating age, so leap years are automatically taken into account.",
  },
];

export default function AgeCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Age Calculator</h1>

      <p className="page-description">
        Calculate your exact age in years, months, and days, along with useful
        age statistics and time until your next birthday.
      </p>

      <div className="mt-8">
        <AgeCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">How is age calculated?</h2>

        <p className="body-copy">
          Your age is calculated by comparing your date of birth with the
          selected target date.
        </p>

        <p className="body-copy">
          The calculator first counts the number of completed years, then the
          remaining completed months, and finally the remaining days.
        </p>

        <div className="formula-box">
          Exact age = Completed years + Completed months + Remaining days
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Age calculation example</h2>

        <div className="example-box">
          <p>
            Suppose someone was born on <strong>15 January 2000</strong> and
            their age is calculated on <strong>20 March 2025</strong>.
          </p>

          <p className="body-copy">
            From 15 January 2000 to 15 January 2025 = 25 years.
          </p>

          <p className="body-copy">
            From 15 January to 15 March = 2 additional months.
          </p>

          <p className="body-copy">
            From 15 March to 20 March = 5 additional days.
          </p>

          <p className="mt-4 font-semibold">
            Exact age: 25 years, 2 months, and 5 days
          </p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">What else does the calculator show?</h2>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-semibold">Total months</h3>

            <p className="body-copy">
              This gives an approximate count of how many complete months have
              passed since the date of birth.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Total weeks and days</h3>

            <p className="body-copy">
              The calculator also shows the total number of weeks and calendar
              days between the two selected dates.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Next birthday</h3>

            <p className="body-copy">
              You can also see how many days remain until the next birthday
              based on the selected target date.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Why exact age can be different</h2>

        <p className="body-copy">
          Months do not all contain the same number of days, and leap years add
          an extra day to February. Because of this, calculating exact age is
          more accurate when calendar dates are compared directly instead of
          simply dividing the number of days by 365.
        </p>
      </section>

      <FAQSection items={ageFAQs} />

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
