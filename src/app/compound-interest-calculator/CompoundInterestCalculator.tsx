"use client";

import { useMemo, useState } from "react";

import CalculatorShell from "@/components/calculator/CalculatorShell";
import CalculatorTabs from "@/components/calculator/CalculatorTabs";
import InlineNumberInput from "@/components/calculator/InlineNumberInput";
import ResultExplainer from "@/components/calculator/ResultExplainer";

type Frequency =
  | "annually"
  | "semiannually"
  | "quarterly"
  | "monthly"
  | "weekly"
  | "daily";

const frequencyOptions: {
  id: Frequency;
  label: string;
  periodsPerYear: number;
  periodLabel: string;
}[] = [
  { id: "annually", label: "Annually", periodsPerYear: 1, periodLabel: "year" },
  {
    id: "semiannually",
    label: "Semi-annually",
    periodsPerYear: 2,
    periodLabel: "half-year",
  },
  {
    id: "quarterly",
    label: "Quarterly",
    periodsPerYear: 4,
    periodLabel: "quarter",
  },
  { id: "monthly", label: "Monthly", periodsPerYear: 12, periodLabel: "month" },
  { id: "weekly", label: "Weekly", periodsPerYear: 52, periodLabel: "week" },
  { id: "daily", label: "Daily", periodsPerYear: 365, periodLabel: "day" },
];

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

export default function CompoundInterestCalculator() {
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [principal, setPrincipal] = useState("100000");
  const [annualRate, setAnnualRate] = useState("8");
  const [years, setYears] = useState("10");
  const [contribution, setContribution] = useState("0");

  const preset = frequencyOptions.find((item) => item.id === frequency)!;

  const calculation = useMemo(() => {
    const p = parseNumber(principal);
    const rate = parseNumber(annualRate);
    const duration = parseNumber(years);
    const periodicContribution = parseNumber(contribution);

    if (
      p === null ||
      rate === null ||
      duration === null ||
      periodicContribution === null ||
      p < 0 ||
      rate < 0 ||
      duration <= 0 ||
      periodicContribution < 0 ||
      (p === 0 && periodicContribution === 0)
    ) {
      return null;
    }

    const n = preset.periodsPerYear;
    const periods = n * duration;
    const periodRate = rate / 100 / n;

    const growth = Math.pow(1 + periodRate, periods);
    const principalGrowth = p * growth;

    const contributionGrowth =
      periodicContribution === 0
        ? 0
        : periodRate === 0
          ? periodicContribution * periods
          : periodicContribution * ((growth - 1) / periodRate);

    const finalAmount = principalGrowth + contributionGrowth;
    const totalContributions = periodicContribution * periods;
    const totalPrincipalInvested = p + totalContributions;
    const totalInterest = finalAmount - totalPrincipalInvested;

    return {
      finalAmount,
      totalInterest,
      totalPrincipalInvested,
      totalContributions,
    };
  }, [principal, annualRate, years, contribution, preset]);

  const explanation =
    calculation === null
      ? "Enter a valid principal (or contribution), interest rate, and duration."
      : `Starting with ${formatNumber(
          parseNumber(principal) ?? 0,
        )} at ${annualRate}% annual interest, compounded ${preset.label.toLowerCase()}, over ${years} years, the investment grows to ${formatNumber(
          calculation.finalAmount,
        )}.`;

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
            result={formatNumber(calculation?.finalAmount ?? null)}
            formula="A = P × (1 + r/n)^(n×t) + C × (((1 + r/n)^(n×t) − 1) ÷ (r/n))"
            explanation={explanation}
          >
            {calculation && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total interest earned
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {formatNumber(calculation.totalInterest)}
                  </p>
                </div>

                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total principal invested
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {formatNumber(calculation.totalPrincipalInvested)}
                  </p>
                </div>
              </div>
            )}
          </ResultExplainer>
        }
      >
        <p className="mb-7 text-sm leading-6 text-[var(--text-secondary)]">
          Enter the initial principal, annual interest rate, duration, and an
          optional contribution for each compounding period.
        </p>

        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Initial principal
            </p>

            <InlineNumberInput
              value={principal}
              onChange={setPrincipal}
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
                width="small"
              />

              <span className="text-base font-medium text-[var(--text-secondary)]">
                years
              </span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
              Contribution per period (optional)
            </p>

            <InlineNumberInput
              value={contribution}
              onChange={setContribution}
              width="wide"
            />
          </div>
        </div>
      </CalculatorShell>
    </div>
  );
}
