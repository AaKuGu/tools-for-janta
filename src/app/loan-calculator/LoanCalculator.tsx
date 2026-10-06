"use client";

import { useMemo, useState } from "react";

import CalculatorShell from "@/components/calculator/CalculatorShell";
import CalculatorTabs from "@/components/calculator/CalculatorTabs";
import InlineNumberInput from "@/components/calculator/InlineNumberInput";
import ResultExplainer from "@/components/calculator/ResultExplainer";

type LoanType = "home" | "car" | "personal" | "education";

const loanPresets: Record<
  LoanType,
  {
    label: string;
    defaultAmount: string;
    defaultDownPayment: string;
    defaultRate: string;
    defaultYears: string;
    hasDownPayment: boolean;
  }
> = {
  home: {
    label: "Home loan",
    defaultAmount: "4000000",
    defaultDownPayment: "800000",
    defaultRate: "8.5",
    defaultYears: "20",
    hasDownPayment: true,
  },
  car: {
    label: "Car loan",
    defaultAmount: "1000000",
    defaultDownPayment: "150000",
    defaultRate: "9",
    defaultYears: "7",
    hasDownPayment: true,
  },
  personal: {
    label: "Personal loan",
    defaultAmount: "300000",
    defaultDownPayment: "0",
    defaultRate: "13",
    defaultYears: "3",
    hasDownPayment: false,
  },
  education: {
    label: "Education loan",
    defaultAmount: "1500000",
    defaultDownPayment: "0",
    defaultRate: "10",
    defaultYears: "8",
    hasDownPayment: false,
  },
};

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

  return value.toLocaleString("en-US", {
    maximumFractionDigits,
  });
}

export default function LoanCalculator() {
  const [loanType, setLoanType] = useState<LoanType>("home");

  const [amount, setAmount] = useState(loanPresets.home.defaultAmount);
  const [downPayment, setDownPayment] = useState(
    loanPresets.home.defaultDownPayment,
  );
  const [annualInterestRate, setAnnualInterestRate] = useState(
    loanPresets.home.defaultRate,
  );
  const [loanTenureYears, setLoanTenureYears] = useState(
    loanPresets.home.defaultYears,
  );

  const preset = loanPresets[loanType];

  function handleTabChange(nextType: LoanType) {
    const nextPreset = loanPresets[nextType];

    setLoanType(nextType);
    setAmount(nextPreset.defaultAmount);
    setDownPayment(nextPreset.defaultDownPayment);
    setAnnualInterestRate(nextPreset.defaultRate);
    setLoanTenureYears(nextPreset.defaultYears);
  }

  const calculation = useMemo(() => {
    const totalAmount = parseNumber(amount);
    const down = preset.hasDownPayment ? parseNumber(downPayment) : 0;
    const annualRate = parseNumber(annualInterestRate);
    const years = parseNumber(loanTenureYears);

    if (
      totalAmount === null ||
      down === null ||
      annualRate === null ||
      years === null ||
      totalAmount <= 0 ||
      annualRate < 0 ||
      years <= 0 ||
      down < 0 ||
      down >= totalAmount
    ) {
      return null;
    }

    const principal = totalAmount - down;
    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    if (!Number.isFinite(months)) {
      return null;
    }

    const emi =
      monthlyRate === 0
        ? principal / months
        : principal * monthlyRate /
          -Math.expm1(-months * Math.log1p(monthlyRate));

    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - principal);

    if (
      ![principal, emi, totalPayment, totalInterest].every(Number.isFinite)
    ) {
      return null;
    }

    return {
      principal,
      months,
      emi,
      totalPayment,
      totalInterest,
    };
  }, [amount, downPayment, annualInterestRate, loanTenureYears, preset]);

  const explanation =
    calculation === null
      ? preset.hasDownPayment
        ? "Enter a valid total cost, down payment, interest rate, and loan tenure."
        : "Enter a valid loan amount, interest rate, and loan tenure."
      : `For ${loanType === "education" ? "an" : "a"} ${preset.label.toLowerCase()} of ${formatNumber(
          calculation.principal,
        )} at ${annualInterestRate}% annual interest for ${loanTenureYears} ${
          parseNumber(loanTenureYears) === 1 ? "year" : "years"
        }, the estimated monthly EMI is ${formatNumber(
          calculation.emi,
        )}.`;

  return (
    <div>
      <CalculatorTabs
        items={Object.entries(loanPresets).map(([id, value]) => ({
          id: id as LoanType,
          label: value.label,
        }))}
        active={loanType}
        onChange={handleTabChange}
      />

      <CalculatorShell
        explainer={
          <ResultExplainer
            title="Estimated monthly EMI"
            result={formatNumber(calculation?.emi ?? null)}
            formula={
              parseNumber(annualInterestRate) === 0
                ? "EMI = P ÷ n (when r = 0)"
                : "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)"
            }
            explanation={explanation}
          >
            {calculation && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Loan principal
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {formatNumber(calculation.principal)}
                  </p>
                </div>

                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total interest
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {formatNumber(calculation.totalInterest)}
                  </p>
                </div>

                <div className="bg-[var(--surface)] p-4 sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total payment
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {formatNumber(calculation.totalPayment)}
                  </p>
                </div>
              </div>
            )}
          </ResultExplainer>
        }
      >
        <p className="mb-7 text-sm leading-6 text-[var(--text-secondary)]">
          {preset.hasDownPayment
            ? "Enter the total cost, down payment, interest rate, and tenure."
            : "Enter the loan amount, interest rate, and tenure."}
        </p>

        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              {preset.hasDownPayment ? "Total cost" : "Loan amount"}
            </p>

            <InlineNumberInput
              value={amount}
              onChange={setAmount}
              ariaLabel={preset.hasDownPayment ? "Total cost" : "Loan amount"}
              width="wide"
            />
          </div>

          {preset.hasDownPayment && (
            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
                Down payment
              </p>

              <InlineNumberInput
                value={downPayment}
                onChange={setDownPayment}
                ariaLabel="Down payment"
                width="wide"
              />
            </div>
          )}

          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Annual interest rate
            </p>

            <InlineNumberInput
              value={annualInterestRate}
              onChange={setAnnualInterestRate}
              ariaLabel="Annual interest rate (%)"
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
                ariaLabel="Loan tenure (years)"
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
