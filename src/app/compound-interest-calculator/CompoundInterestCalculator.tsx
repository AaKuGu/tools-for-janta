"use client";

import { useMemo, useState } from "react";

import CalculatorShell from "@/components/calculator/CalculatorShell";
import CalculatorTabs from "@/components/calculator/CalculatorTabs";
import CurrencySelect from "@/components/calculator/CurrencySelect";
import InlineNumberInput from "@/components/calculator/InlineNumberInput";
import ResultExplainer from "@/components/calculator/ResultExplainer";
import {
  DEFAULT_CURRENCY,
  formatCurrency,
  getCurrency,
  type CurrencyCode,
} from "@/lib/currency";

type Frequency = "annually" | "semiannually" | "quarterly" | "monthly" | "daily";

const frequencyOptions: {
  id: Frequency;
  label: string;
  periodsPerYear: number;
}[] = [
  { id: "annually", label: "Annually", periodsPerYear: 1 },
  { id: "semiannually", label: "Semi-annually", periodsPerYear: 2 },
  { id: "quarterly", label: "Quarterly", periodsPerYear: 4 },
  { id: "monthly", label: "Monthly", periodsPerYear: 12 },
  { id: "daily", label: "Daily (365 days)", periodsPerYear: 365 },
];

const MAX_PRINCIPAL = 1e12;
const MAX_RATE = 1000;
const MAX_YEARS = 1000;
const MAX_RESULT = 1e15;

function parseNumber(value: string) {
  if (value.trim() === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function formatInput(value: number) {
  return value.toLocaleString("en-US", { maximumFractionDigits: 10 });
}

type Outcome =
  | { ok: false; message: string }
  | {
      ok: true;
      principal: number;
      rate: number;
      years: number;
      periodsPerYear: number;
      finalAmount: number;
      totalInterest: number;
    };

function calculate(
  principalText: string,
  rateText: string,
  yearsText: string,
  periodsPerYear: number,
  currency: CurrencyCode,
): Outcome {
  const principal = parseNumber(principalText);
  const rate = parseNumber(rateText);
  const years = parseNumber(yearsText);

  if (principal === null || rate === null || years === null) {
    return {
      ok: false,
      message: "Enter a valid principal, interest rate, and duration.",
    };
  }

  if (principal <= 0) {
    return { ok: false, message: "Principal must be greater than 0." };
  }

  if (rate < 0) {
    return { ok: false, message: "Interest rate cannot be negative." };
  }

  if (years <= 0) {
    return { ok: false, message: "Duration must be greater than 0 years." };
  }

  if (principal > MAX_PRINCIPAL || rate > MAX_RATE || years > MAX_YEARS) {
    return {
      ok: false,
      message: `Use a principal up to ${formatCurrency(
        MAX_PRINCIPAL,
        currency,
      )}, a rate up to ${MAX_RATE}%, and a duration up to ${MAX_YEARS} years.`,
    };
  }

  const finalAmount =
    principal * Math.pow(1 + rate / 100 / periodsPerYear, periodsPerYear * years);

  if (!Number.isFinite(finalAmount) || finalAmount > MAX_RESULT) {
    return {
      ok: false,
      message:
        "The final amount is too large to calculate accurately. Try a lower rate or shorter duration.",
    };
  }

  return {
    ok: true,
    principal,
    rate,
    years,
    periodsPerYear,
    finalAmount,
    totalInterest: finalAmount - principal,
  };
}

export default function CompoundInterestCalculator() {
  const [frequency, setFrequency] = useState<Frequency>("annually");
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const money = (value: number, maximumFractionDigits = 2) =>
    formatCurrency(value, currency, maximumFractionDigits);
  const [principal, setPrincipal] = useState("10000");
  const [annualRate, setAnnualRate] = useState("10");
  const [years, setYears] = useState("2");

  const option = frequencyOptions.find((item) => item.id === frequency)!;

  const outcome = useMemo(
    () => calculate(principal, annualRate, years, option.periodsPerYear, currency),
    [principal, annualRate, years, option.periodsPerYear, currency],
  );

  const formula = outcome.ok
    ? `A = ${money(outcome.principal, 10)} × (1 + ${formatInput(
        outcome.rate,
      )}% ÷ ${outcome.periodsPerYear})^(${outcome.periodsPerYear} × ${formatInput(
        outcome.years,
      )}) = ${money(outcome.finalAmount)}`
    : "A = P × (1 + r/n)^(n×t)";

  const explanation = outcome.ok
    ? `${money(outcome.principal)} invested at ${formatInput(
        outcome.rate,
      )}% annual interest, compounded ${option.label.toLowerCase()} for ${formatInput(
        outcome.years,
      )} ${outcome.years === 1 ? "year" : "years"}, grows to ${money(
        outcome.finalAmount,
      )}. Total interest earned is ${money(outcome.totalInterest)}.`
    : outcome.message;

  return (
    <div>
      <CalculatorTabs
        items={frequencyOptions.map((item) => ({
          id: item.id,
          label: item.label,
        }))}
        active={frequency}
        onChange={setFrequency}
        label="compounding frequency"
      />

      <CalculatorShell
        explainer={
          <ResultExplainer
            title="Final amount"
            result={outcome.ok ? money(outcome.finalAmount) : "—"}
            formula={formula}
            explanation={explanation}
          >
            {outcome.ok && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total interest earned
                  </p>

                  <p className="mt-2 break-words text-xl font-bold text-[var(--text-primary)]">
                    {money(outcome.totalInterest)}
                  </p>
                </div>

                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Initial principal
                  </p>

                  <p className="mt-2 break-words text-xl font-bold text-[var(--text-primary)]">
                    {money(outcome.principal)}
                  </p>
                </div>
              </div>
            )}
          </ResultExplainer>
        }
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <p className="mb-7 text-sm leading-6 text-[var(--text-secondary)]">
          Enter the initial principal, annual interest rate, and duration, then
          choose how often interest compounds.
        </p>

        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Initial principal
            </p>

            <InlineNumberInput
              value={principal}
              onChange={setPrincipal}
              ariaLabel="Initial principal"
              prefix={getCurrency(currency).symbol}
              width="wide"
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Annual interest rate
            </p>

            <InlineNumberInput
              value={annualRate}
              onChange={setAnnualRate}
              ariaLabel="Annual interest rate (%)"
              suffix="%"
              width="small"
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Duration
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <InlineNumberInput
                value={years}
                onChange={setYears}
                ariaLabel="Duration (years)"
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
