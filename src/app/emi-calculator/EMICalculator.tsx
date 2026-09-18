"use client";

import { useMemo, useState } from "react";

function formatNumber(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "—";

  return value.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  });
}

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState("500000");
  const [interestRate, setInterestRate] = useState("10");
  const [tenureYears, setTenureYears] = useState("5");

  const result = useMemo(() => {
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(tenureYears);

    if (
      loanAmount === "" ||
      interestRate === "" ||
      tenureYears === "" ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      return null;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    let emi: number;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const growth = Math.pow(1 + monthlyRate, months);

      emi = (principal * monthlyRate * growth) / (growth - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
      emi,
      totalInterest,
      totalPayment,
      months,
    };
  }, [loanAmount, interestRate, tenureYears]);

  return (
    <section className="tool-card">
      <div className="tool-grid tool-grid-2">
        <label className="tool-label">
          <span>Loan amount</span>

          <input
            type="number"
            inputMode="decimal"
            min="0"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            className="tool-input"
          />
        </label>

        <label className="tool-label">
          <span>Annual interest rate</span>

          <div className="input-with-suffix">
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              className="tool-input"
            />

            <span className="input-suffix">%</span>
          </div>
        </label>

        <label className="tool-label">
          <span>Loan tenure</span>

          <div className="input-with-suffix">
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={tenureYears}
              onChange={(e) => setTenureYears(e.target.value)}
              className="tool-input"
            />

            <span className="input-suffix">years</span>
          </div>
        </label>
      </div>

      {result && (
        <>
          <div className="tool-grid tool-grid-2 mt-6">
            <div className="result-box">
              <p className="result-label">Monthly EMI</p>
              <p className="result-value">{formatNumber(result.emi)}</p>
            </div>

            <div className="result-box">
              <p className="result-label">Total interest</p>
              <p className="result-value">
                {formatNumber(result.totalInterest)}
              </p>
            </div>

            <div className="result-box">
              <p className="result-label">Total payment</p>
              <p className="result-value">
                {formatNumber(result.totalPayment)}
              </p>
            </div>

            <div className="result-box">
              <p className="result-label">Total months</p>
              <p className="result-value">{result.months}</p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
