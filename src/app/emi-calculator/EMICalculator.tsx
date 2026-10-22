"use client";

import { useMemo, useState } from "react";

import CalculatorShell from "@/components/calculator/CalculatorShell";
import CurrencySelect from "@/components/calculator/CurrencySelect";
import InlineNumberInput from "@/components/calculator/InlineNumberInput";
import ResultExplainer from "@/components/calculator/ResultExplainer";
import {
  DEFAULT_CURRENCY,
  formatCurrency,
  getCurrency,
  type CurrencyCode,
} from "@/lib/currency";

function parseNumber(value: string) {
  if (value.trim() === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function formatNumber(value: number | null, maximumFractionDigits = 2) {
  if (value === null || !Number.isFinite(value)) {
    return "—";
  }

  return value.toLocaleString(undefined, {
    maximumFractionDigits,
  });
}

export default function EMICalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const money = (value: number | null) => formatCurrency(value, currency);
  const [loanAmount, setLoanAmount] = useState("500000");
  const [annualInterestRate, setAnnualInterestRate] = useState("10");
  const [loanTenureYears, setLoanTenureYears] = useState("5");

  const calculation = useMemo(() => {
    const principal = parseNumber(loanAmount);
    const annualRate = parseNumber(annualInterestRate);
    const years = parseNumber(loanTenureYears);

    if (
      principal === null ||
      annualRate === null ||
      years === null ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      return null;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    if (!Number.isFinite(months)) {
      return null;
    }

    let emi: number;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const denominator = -Math.expm1(
        -months * Math.log1p(monthlyRate),
      );

      emi = (principal * monthlyRate) / denominator;
    }

    const totalPayment = emi * months;
    const totalInterest = Math.max(totalPayment - principal, 0);

    if (
      !Number.isFinite(monthlyRate) ||
      !Number.isFinite(emi) ||
      !Number.isFinite(totalPayment) ||
      !Number.isFinite(totalInterest)
    ) {
      return null;
    }

    return {
      principal,
      months,
      emi,
      totalPayment,
      totalInterest,
      monthlyRate,
    };
  }, [loanAmount, annualInterestRate, loanTenureYears]);

  const formula =
    calculation === null
      ? undefined
      : calculation.monthlyRate === 0
        ? `${money(calculation.principal)} ÷ ${formatNumber(
            calculation.months,
          )} = ${money(calculation.emi)}`
        : `EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)`;

  const explanation =
    calculation === null
      ? "Enter a valid loan amount, interest rate, and loan tenure."
      : `For a loan of ${money(
          calculation.principal,
        )} at ${annualInterestRate}% annual interest for ${loanTenureYears} years, the estimated monthly EMI is ${money(
          calculation.emi,
        )}.`;

  return (
    <div>
      <CalculatorShell
        explainer={
          <ResultExplainer
            title="Estimated monthly EMI"
            result={money(calculation?.emi ?? null)}
            formula={formula}
            explanation={explanation}
          >
            {calculation && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total interest
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {money(calculation.totalInterest)}
                  </p>
                </div>

                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total payment
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {money(calculation.totalPayment)}
                  </p>
                </div>
              </div>
            )}
          </ResultExplainer>
        }
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <p className="mb-7 text-sm leading-6 text-[var(--text-secondary)]">
          Enter the loan amount, annual interest rate, and loan tenure.
        </p>

        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Loan amount
            </p>

            <InlineNumberInput
              value={loanAmount}
              onChange={setLoanAmount}
              ariaLabel="Loan amount"
              prefix={getCurrency(currency).symbol}
              width="wide"
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Annual interest rate
            </p>

            <InlineNumberInput
              value={annualInterestRate}
              onChange={setAnnualInterestRate}
              ariaLabel="Annual interest rate"
              suffix="%"
              width="small"
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Loan tenure
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <InlineNumberInput
                value={loanTenureYears}
                onChange={setLoanTenureYears}
                ariaLabel="Loan tenure in years"
                width="small"
              />

              <span className="text-base font-medium text-[var(--text-secondary)]">
                years
              </span>
            </div>
          </div>
        </div>
      </CalculatorShell>
    </div>
  );
}
