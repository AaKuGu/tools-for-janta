import type { Metadata } from "next";
import Link from "next/link";

import AgeCalculator from "./AgeCalculator";

export const metadata: Metadata = {
  title: "Age Calculator - Calculate Your Exact Age",

  description:
    "Free age calculator to calculate your exact age in years, months and days, total days lived, total weeks and days until your next birthday.",

  alternates: {
    canonical: "/age-calculator",
  },
};

export default function AgeCalculatorPage() {
  return (
    <main className="tool-container">
      <h1 className="page-title">Age Calculator</h1>

      <p className="page-description">
        Enter your date of birth to calculate your exact age in years, months
        and days, plus total days lived and time until your next birthday.
      </p>

      <div className="mt-8">
        <AgeCalculator />
      </div>

      <section className="section">
        <h2 className="section-title">How does the age calculator work?</h2>

        <p className="body-copy">
          The calculator compares your date of birth with the date you choose
          and finds the number of complete years, months and days between the
          two dates.
        </p>

        <p className="body-copy">
          It also calculates the total number of days and weeks between those
          dates and estimates how many days remain until your next birthday.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Age calculation example</h2>

        <div className="example-box">
          <p>
            Suppose your date of birth is <strong>1 January 2000</strong>.
          </p>

          <p className="body-copy">
            On <strong>1 January 2026</strong>, your exact age would be:
          </p>

          <p className="mt-4 text-xl font-semibold">
            26 years, 0 months and 0 days
          </p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">
          Why is exact age different from total days?
        </h2>

        <p className="body-copy">
          Calendar months do not all contain the same number of days. Some
          months contain 30 days, some 31, and February contains 28 or 29
          depending on the year.
        </p>

        <p className="body-copy">
          That is why an exact calendar age is calculated using years, months
          and days instead of simply dividing total days by 365.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Leap years and age calculation</h2>

        <p className="body-copy">
          Leap years contain an extra day in February. Because this calculator
          works with real calendar dates, leap years are included automatically
          when calculating total days and exact age.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Frequently asked questions</h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="font-semibold">How can I calculate my exact age?</h3>

            <p className="body-copy">
              Enter your date of birth and select the date on which you want to
              calculate your age. The calculator returns your age in complete
              years, months and days.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Can I calculate my age on a future date?
            </h3>

            <p className="body-copy">
              Yes. Change the calculation date to any future date to see how old
              you will be on that day.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Can I calculate how old I was on a past date?
            </h3>

            <p className="body-copy">
              Yes. Select any past calculation date that comes after your date
              of birth.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">How many days old am I?</h3>

            <p className="body-copy">
              The calculator shows the total number of calendar days between
              your date of birth and the selected calculation date.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Does the calculator account for leap years?
            </h3>

            <p className="body-copy">
              Yes. Leap years are included automatically because the calculation
              uses actual calendar dates.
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
              Calculate percentages, percentage changes and percentage
              differences.
            </p>
          </Link>

          <Link href="/discount-calculator" className="tool-link-card">
            <p className="tool-link-title">Discount Calculator</p>

            <p className="tool-link-description">
              Calculate sale price, savings, and extra discounts.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
