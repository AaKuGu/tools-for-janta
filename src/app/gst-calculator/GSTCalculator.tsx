"use client";

import { useMemo, useState } from "react";

import CalculatorShell from "@/components/calculator/CalculatorShell";
import CalculatorTabs from "@/components/calculator/CalculatorTabs";
import InlineNumberInput from "@/components/calculator/InlineNumberInput";
import MiniBox from "@/components/calculator/MiniBox";
import ResultExplainer from "@/components/calculator/ResultExplainer";

type GSTMode = "add" | "remove";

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

const gstTabs = [
  {
    id: "add" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <span>Add</span>
        <MiniBox />
        <span>% GST to</span>
        <MiniBox />
      </span>
    ),
  },
  {
    id: "remove" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <span>Remove</span>
        <MiniBox />
        <span>% GST from</span>
        <MiniBox />
      </span>
    ),
  },
];

const gstRates = [5, 12, 18, 28];

export default function GSTCalculator() {
  const [mode, setMode] = useState<GSTMode>("add");

  const [amount, setAmount] = useState("1000");
  const [gstRate, setGstRate] = useState("18");

  const calculation = useMemo(() => {
    const value = parseNumber(amount);
    const rate = parseNumber(gstRate);

    if (value === null || rate === null || value < 0 || rate < 0) {
      return null;
    }

    if (mode === "add") {
      const gstAmount = (value * rate) / 100;
      const finalAmount = value + gstAmount;

      if (!Number.isFinite(gstAmount) || !Number.isFinite(finalAmount)) {
        return null;
      }

      return {
        baseAmount: value,
        gstAmount,
        finalAmount,
      };
    }

    const divisor = 1 + rate / 100;

    if (divisor === 0) {
      return null;
    }

    const baseAmount = value / divisor;
    const gstAmount = value - baseAmount;

    if (!Number.isFinite(baseAmount) || !Number.isFinite(gstAmount)) {
      return null;
    }

    return {
      baseAmount,
      gstAmount,
      finalAmount: value,
    };
  }, [mode, amount, gstRate]);

  const formula =
    calculation === null
      ? undefined
      : mode === "add"
        ? `${amount} × ${gstRate} ÷ 100 = ${formatNumber(
            calculation.gstAmount,
          )} GST`
        : `${amount} ÷ (1 + ${gstRate} ÷ 100) = ${formatNumber(
            calculation.baseAmount,
          )}`;

  const explanation =
    calculation === null
      ? "Enter a valid amount and GST rate."
      : mode === "add"
        ? `${gstRate}% GST on ${amount} is ${formatNumber(
            calculation.gstAmount,
          )}. The GST-inclusive total is ${formatNumber(
            calculation.finalAmount,
          )}.`
        : `${amount} includes ${gstRate}% GST. The amount before GST is ${formatNumber(
            calculation.baseAmount,
          )}, and the GST portion is ${formatNumber(calculation.gstAmount)}.`;
  const isCustomRate = !gstRates.includes(Number(gstRate));

  return (
    <div>
      <CalculatorTabs items={gstTabs} active={mode} onChange={setMode} />

      <CalculatorShell
        explainer={
          <ResultExplainer
            title={
              mode === "add" ? "Amount including GST" : "Amount before GST"
            }
            result={
              mode === "add"
                ? formatNumber(calculation?.finalAmount ?? null)
                : formatNumber(calculation?.baseAmount ?? null)
            }
            formula={formula}
            explanation={explanation}
          >
            {calculation && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    GST amount
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {formatNumber(calculation.gstAmount)}
                  </p>
                </div>

                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    GST rate
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {gstRate}%
                  </p>
                </div>
              </div>
            )}
          </ResultExplainer>
        }
      >
        <p className="mb-5 text-sm leading-6 text-[var(--text-secondary)]">
          {mode === "add"
            ? "Enter an amount and GST rate to calculate the GST-inclusive total."
            : "Enter a GST-inclusive amount and GST rate to find the amount before GST."}
        </p>

        {/* GST RATE PRESETS */}
        <div className="mb-7 flex flex-wrap gap-2">
          {gstRates.map((rate) => {
            const isActive = gstRate === String(rate);

            return (
              <button
                key={rate}
                type="button"
                aria-pressed={isActive}
                onClick={() => setGstRate(String(rate))}
                className={`
                  min-h-10
                  border px-4 py-2
                  text-sm font-semibold
                  transition-all duration-200
                  ${
                    isActive
                      ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                      : "border-[var(--border)] bg-white text-[var(--text-primary)] hover:border-[var(--brand)]"
                  }
                `}
              >
                {rate}%
              </button>
            );
          })}

          <button
            type="button"
            aria-pressed={isCustomRate}
            onClick={() => setGstRate("")}
            className={`
              min-h-10
              border px-4 py-2
              text-sm font-semibold
              transition-all duration-200
              ${
                isCustomRate
                  ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                  : "border-[var(--border)] bg-white text-[var(--text-primary)] hover:border-[var(--brand)]"
              }
            `}
          >
            Custom
          </button>
        </div>

        {mode === "add" && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
            <InlineNumberInput
              value={amount}
              onChange={setAmount}
              ariaLabel="Amount"
              width="wide"
            />

            <span className="whitespace-nowrap">plus</span>

            <InlineNumberInput
              value={gstRate}
              onChange={setGstRate}
              ariaLabel="GST rate"
              suffix="%"
              width="small"
            />

            <span className="whitespace-nowrap">GST</span>
          </div>
        )}

        {mode === "remove" && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
            <span className="whitespace-nowrap">Remove</span>

            <InlineNumberInput
              value={gstRate}
              onChange={setGstRate}
              ariaLabel="GST rate"
              suffix="%"
              width="small"
            />

            <span className="whitespace-nowrap">GST from</span>

            <InlineNumberInput
              value={amount}
              onChange={setAmount}
              ariaLabel="GST-inclusive amount"
              width="wide"
            />
          </div>
        )}
      </CalculatorShell>
    </div>
  );
}
