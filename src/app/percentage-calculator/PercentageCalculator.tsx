"use client";

import { useMemo, useState } from "react";

import CalculatorShell from "@/components/calculator/CalculatorShell";
import CalculatorTabs from "@/components/calculator/CalculatorTabs";
import InlineNumberInput from "@/components/calculator/InlineNumberInput";
import MiniBox from "@/components/calculator/MiniBox";
import ResultExplainer from "@/components/calculator/ResultExplainer";

type CalculatorType =
  | "general"
  | "percentage-of"
  | "what-percent"
  | "percent-of-what"
  | "change"
  | "difference";

type SolvedField = "percentage" | "base" | "result";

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

const calculatorTabs = [
  {
    id: "general" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <MiniBox />
        <span>% of</span>
        <MiniBox />
        <span>=</span>
        <MiniBox />
        <span>?</span>
      </span>
    ),
  },
  {
    id: "percentage-of" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <span>What is</span>
        <MiniBox />
        <span>% of</span>
        <MiniBox />
        <span>?</span>
      </span>
    ),
  },
  {
    id: "what-percent" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <MiniBox />
        <span>is what % of</span>
        <MiniBox />
        <span>?</span>
      </span>
    ),
  },
  {
    id: "percent-of-what" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <MiniBox />
        <span>is</span>
        <MiniBox />
        <span>% of what?</span>
      </span>
    ),
  },
  {
    id: "change" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <MiniBox />
        <span>→</span>
        <MiniBox />
        <span>change %?</span>
      </span>
    ),
  },
  {
    id: "difference" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <MiniBox />
        <span>vs</span>
        <MiniBox />
        <span>difference %?</span>
      </span>
    ),
  },
];

export default function PercentageCalculator() {
  const [activeCalculator, setActiveCalculator] =
    useState<CalculatorType>("general");

  // General calculator
  const [generalPercent, setGeneralPercent] = useState("20");
  const [generalBase, setGeneralBase] = useState("100");
  const [generalResult, setGeneralResult] = useState("");

  // What is X% of Y?
  const [percent, setPercent] = useState("25");
  const [ofNumber, setOfNumber] = useState("200");

  // X is what % of Y?
  const [part, setPart] = useState("50");
  const [whole, setWhole] = useState("200");

  // X is Y% of what?
  const [knownPart, setKnownPart] = useState("50");
  const [knownPercent, setKnownPercent] = useState("25");

  // Percentage change
  const [originalValue, setOriginalValue] = useState("100");
  const [newValue, setNewValue] = useState("125");

  // Percentage difference
  const [differenceA, setDifferenceA] = useState("100");
  const [differenceB, setDifferenceB] = useState("120");

  const generalSolution = useMemo(() => {
    const percentage = parseNumber(generalPercent);
    const base = parseNumber(generalBase);
    const result = parseNumber(generalResult);

    const supplied = [percentage, base, result].filter(
      (value) => value !== null,
    ).length;

    if (supplied !== 2) {
      return null;
    }

    if (percentage === null && base !== null && result !== null) {
      if (base === 0) return null;

      return {
        field: "percentage" as SolvedField,
        value: (result / base) * 100,
      };
    }

    if (base === null && percentage !== null && result !== null) {
      if (percentage === 0) return null;

      return {
        field: "base" as SolvedField,
        value: result / (percentage / 100),
      };
    }

    if (result === null && percentage !== null && base !== null) {
      return {
        field: "result" as SolvedField,
        value: (percentage / 100) * base,
      };
    }

    return null;
  }, [generalPercent, generalBase, generalResult]);

  const percentageOf = useMemo(() => {
    const p = parseNumber(percent);
    const number = parseNumber(ofNumber);

    if (p === null || number === null) {
      return null;
    }

    return (p / 100) * number;
  }, [percent, ofNumber]);

  const whatPercent = useMemo(() => {
    const x = parseNumber(part);
    const y = parseNumber(whole);

    if (x === null || y === null || y === 0) {
      return null;
    }

    return (x / y) * 100;
  }, [part, whole]);

  const percentOfWhat = useMemo(() => {
    const value = parseNumber(knownPart);
    const p = parseNumber(knownPercent);

    if (value === null || p === null || p === 0) {
      return null;
    }

    return value / (p / 100);
  }, [knownPart, knownPercent]);

  const percentageChange = useMemo(() => {
    const original = parseNumber(originalValue);
    const next = parseNumber(newValue);

    if (original === null || next === null || original === 0) {
      return null;
    }

    return ((next - original) / Math.abs(original)) * 100;
  }, [originalValue, newValue]);

  const percentageDifference = useMemo(() => {
    const a = parseNumber(differenceA);
    const b = parseNumber(differenceB);

    if (a === null || b === null) {
      return null;
    }

    const average = (Math.abs(a) + Math.abs(b)) / 2;

    if (average === 0) {
      return 0;
    }

    return (Math.abs(a - b) / average) * 100;
  }, [differenceA, differenceB]);

  const formattedPercentageChange =
    percentageChange === null
      ? null
      : `${percentageChange > 0 ? "+" : ""}${formatNumber(percentageChange)}%`;
  const changeResult = formattedPercentageChange ?? "—";

  return (
    <div>
      <CalculatorTabs
        items={calculatorTabs}
        active={activeCalculator}
        onChange={setActiveCalculator}
      />

      {/* GENERAL */}
      {activeCalculator === "general" && (
        <CalculatorShell
          explainer={
            <ResultExplainer
              title="Solve any percentage value"
              result={
                generalSolution
                  ? `${formatNumber(generalSolution.value)}${
                      generalSolution.field === "percentage" ? "%" : ""
                    }`
                  : "—"
              }
              formula={
                generalSolution
                  ? generalSolution.field === "percentage"
                    ? `${generalResult} ÷ ${generalBase} × 100 = ${formatNumber(
                        generalSolution.value,
                      )}%`
                    : generalSolution.field === "base"
                      ? `${generalResult} ÷ (${generalPercent} ÷ 100) = ${formatNumber(
                          generalSolution.value,
                        )}`
                      : `${generalPercent} ÷ 100 × ${generalBase} = ${formatNumber(
                          generalSolution.value,
                        )}`
                  : undefined
              }
              explanation={
                generalSolution
                  ? generalSolution.field === "percentage"
                    ? `${generalResult} is ${formatNumber(
                        generalSolution.value,
                      )}% of ${generalBase}.`
                    : generalSolution.field === "base"
                      ? `${generalResult} is ${generalPercent}% of ${formatNumber(
                          generalSolution.value,
                        )}.`
                      : `${generalPercent}% of ${generalBase} equals ${formatNumber(
                          generalSolution.value,
                        )}.`
                  : "Enter exactly two values and leave the value you want to calculate empty."
              }
            />
          }
        >
          <p className="mb-6 text-sm leading-6 text-[var(--text-secondary)]">
            Enter any two values and leave the value you want to calculate
            empty.
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-base font-medium text-[var(--text-primary)] sm:text-2xl">
            <InlineNumberInput
              value={generalPercent}
              onChange={setGeneralPercent}
              ariaLabel="Percentage"
              suffix="%"
              placeholder="?"
              width="small"
            />

            <span className="whitespace-nowrap">of</span>

            <InlineNumberInput
              value={generalBase}
              onChange={setGeneralBase}
              ariaLabel="Base value"
              placeholder="?"
              width="wide"
            />

            <span className="whitespace-nowrap">=</span>

            <InlineNumberInput
              value={generalResult}
              onChange={setGeneralResult}
              ariaLabel="Result value"
              placeholder="?"
              width="wide"
            />
          </div>
        </CalculatorShell>
      )}

      {/* WHAT IS X% OF Y */}
      {activeCalculator === "percentage-of" && (
        <CalculatorShell
          explainer={
            <ResultExplainer
              title={`${percent}% of ${ofNumber}`}
              result={formatNumber(percentageOf)}
              formula={
                percentageOf === null
                  ? undefined
                  : `${percent} ÷ 100 × ${ofNumber} = ${formatNumber(
                      percentageOf,
                    )}`
              }
              explanation={
                percentageOf === null
                  ? "Enter both values to calculate the result."
                  : `${percent}% of ${ofNumber} equals ${formatNumber(
                      percentageOf,
                    )}.`
              }
            />
          }
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-base font-medium text-[var(--text-primary)] sm:text-2xl">
            <span className="whitespace-nowrap">What is</span>

            <InlineNumberInput
              value={percent}
              onChange={setPercent}
              ariaLabel="Percentage"
              suffix="%"
              width="small"
            />

            <span className="whitespace-nowrap">of</span>

            <InlineNumberInput
              value={ofNumber}
              onChange={setOfNumber}
              ariaLabel="Number"
              width="wide"
            />

            <span>?</span>
          </div>
        </CalculatorShell>
      )}

      {/* X IS WHAT % OF Y */}
      {activeCalculator === "what-percent" && (
        <CalculatorShell
          explainer={
            <ResultExplainer
              title={`${part} is what percent of ${whole}?`}
              result={
                whatPercent === null ? "—" : `${formatNumber(whatPercent)}%`
              }
              formula={
                whatPercent === null
                  ? undefined
                  : `${part} ÷ ${whole} × 100 = ${formatNumber(whatPercent)}%`
              }
              explanation={
                whatPercent === null
                  ? "Enter both values to calculate the percentage."
                  : `${part} represents ${formatNumber(
                      whatPercent,
                    )}% of ${whole}.`
              }
            />
          }
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-base font-medium text-[var(--text-primary)] sm:text-2xl">
            <InlineNumberInput
              value={part}
              onChange={setPart}
              ariaLabel="Part value"
              width="wide"
            />

            <span className="whitespace-nowrap">is what % of</span>

            <InlineNumberInput
              value={whole}
              onChange={setWhole}
              ariaLabel="Whole value"
              width="wide"
            />

            <span>?</span>
          </div>
        </CalculatorShell>
      )}

      {/* X IS Y% OF WHAT */}
      {activeCalculator === "percent-of-what" && (
        <CalculatorShell
          explainer={
            <ResultExplainer
              title={`${knownPart} is ${knownPercent}% of what?`}
              result={formatNumber(percentOfWhat)}
              formula={
                percentOfWhat === null
                  ? undefined
                  : `${knownPart} ÷ (${knownPercent} ÷ 100) = ${formatNumber(
                      percentOfWhat,
                    )}`
              }
              explanation={
                percentOfWhat === null
                  ? "Enter the known value and percentage to calculate the whole."
                  : `${knownPart} is ${knownPercent}% of ${formatNumber(
                      percentOfWhat,
                    )}.`
              }
            />
          }
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-base font-medium text-[var(--text-primary)] sm:text-2xl">
            <InlineNumberInput
              value={knownPart}
              onChange={setKnownPart}
              ariaLabel="Known value"
              width="wide"
            />

            <span className="whitespace-nowrap">is</span>

            <InlineNumberInput
              value={knownPercent}
              onChange={setKnownPercent}
              ariaLabel="Known percentage"
              suffix="%"
              width="small"
            />

            <span className="whitespace-nowrap">of what?</span>
          </div>
        </CalculatorShell>
      )}

      {/* PERCENTAGE CHANGE */}
      {activeCalculator === "change" && (
        <CalculatorShell
          explainer={
            <ResultExplainer
              title={`Change from ${originalValue} to ${newValue}`}
              result={changeResult}
              formula={
                percentageChange === null
                  ? undefined
                  : `(${newValue} − ${originalValue}) ÷ |${originalValue}| × 100 = ${formattedPercentageChange}`
              }
              explanation={
                percentageChange === null
                  ? "Enter an original value other than zero and a new value."
                  : percentageChange > 0
                    ? `The value increased from ${originalValue} to ${newValue}, which is a percentage change of ${formattedPercentageChange}.`
                    : percentageChange < 0
                      ? `The value decreased from ${originalValue} to ${newValue}, which is a percentage change of ${formattedPercentageChange}.`
                      : "The two values are equal, so there is no percentage change."
              }
            />
          }
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-base font-medium text-[var(--text-primary)] sm:text-2xl">
            <span className="whitespace-nowrap">From</span>

            <InlineNumberInput
              value={originalValue}
              onChange={setOriginalValue}
              ariaLabel="Original value"
              width="wide"
            />

            <span className="whitespace-nowrap">to</span>

            <InlineNumberInput
              value={newValue}
              onChange={setNewValue}
              ariaLabel="New value"
              width="wide"
            />

            <span className="whitespace-nowrap">change?</span>
          </div>

          {parseNumber(originalValue) === 0 && (
            <p className="mt-4 text-sm text-[var(--danger)]">
              Percentage change is undefined when the original value is zero.
            </p>
          )}
        </CalculatorShell>
      )}

      {/* PERCENTAGE DIFFERENCE */}
      {activeCalculator === "difference" && (
        <CalculatorShell
          explainer={
            <ResultExplainer
              title={`Difference between ${differenceA} and ${differenceB}`}
              result={
                percentageDifference === null
                  ? "—"
                  : `${formatNumber(percentageDifference)}%`
              }
              formula={
                percentageDifference === null
                  ? undefined
                  : `|${differenceA} − ${differenceB}| ÷ ((|${differenceA}| + |${differenceB}|) ÷ 2) × 100 = ${formatNumber(
                      percentageDifference,
                    )}%`
              }
              explanation={
                percentageDifference === null
                  ? "Enter both values to calculate their percentage difference."
                  : `The percentage difference between ${differenceA} and ${differenceB} is ${formatNumber(
                      percentageDifference,
                    )}%.`
              }
            />
          }
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-base font-medium text-[var(--text-primary)] sm:text-2xl">
            <span className="whitespace-nowrap">
              Percentage difference between
            </span>

            <InlineNumberInput
              value={differenceA}
              onChange={setDifferenceA}
              ariaLabel="First value"
              width="wide"
            />

            <span className="whitespace-nowrap">and</span>

            <InlineNumberInput
              value={differenceB}
              onChange={setDifferenceB}
              ariaLabel="Second value"
              width="wide"
            />

            <span>?</span>
          </div>
        </CalculatorShell>
      )}
    </div>
  );
}
