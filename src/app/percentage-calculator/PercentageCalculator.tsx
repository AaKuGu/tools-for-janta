"use client";

import { useMemo, useState } from "react";

function formatNumber(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "—";

  return value.toLocaleString(undefined, {
    maximumFractionDigits: 10,
  });
}

function NumberField({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
}) {
  return (
    <label className="tool-label">
      <span>{label}</span>

      {suffix ? (
        <div className="input-with-suffix">
          <input
            type="number"
            inputMode="decimal"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="tool-input"
          />

          <span className="input-suffix">{suffix}</span>
        </div>
      ) : (
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="tool-input"
        />
      )}
    </label>
  );
}

function ResultBox({
  value,
  description,
}: {
  value: number | null;
  description?: string;
}) {
  return (
    <div className="result-box">
      <p className="result-label">Result</p>

      <p className="result-value">{formatNumber(value)}</p>

      {value !== null && description && (
        <p className="result-description">{description}</p>
      )}
    </div>
  );
}

export default function PercentageCalculator() {
  const [percent, setPercent] = useState("20");
  const [ofNumber, setOfNumber] = useState("500");

  const [part, setPart] = useState("50");
  const [whole, setWhole] = useState("200");

  const [oldValue, setOldValue] = useState("100");
  const [newValue, setNewValue] = useState("125");

  const [differenceA, setDifferenceA] = useState("100");
  const [differenceB, setDifferenceB] = useState("120");

  const percentageOf = useMemo(() => {
    const p = Number(percent);
    const n = Number(ofNumber);

    if (
      percent === "" ||
      ofNumber === "" ||
      !Number.isFinite(p) ||
      !Number.isFinite(n)
    ) {
      return null;
    }

    return (p / 100) * n;
  }, [percent, ofNumber]);

  const whatPercent = useMemo(() => {
    const x = Number(part);
    const y = Number(whole);

    if (
      part === "" ||
      whole === "" ||
      !Number.isFinite(x) ||
      !Number.isFinite(y) ||
      y === 0
    ) {
      return null;
    }

    return (x / y) * 100;
  }, [part, whole]);

  const percentChange = useMemo(() => {
    const original = Number(oldValue);
    const next = Number(newValue);

    if (
      oldValue === "" ||
      newValue === "" ||
      !Number.isFinite(original) ||
      !Number.isFinite(next) ||
      original === 0
    ) {
      return null;
    }

    return ((next - original) / Math.abs(original)) * 100;
  }, [oldValue, newValue]);

  const percentageDifference = useMemo(() => {
    const a = Number(differenceA);
    const b = Number(differenceB);

    if (
      differenceA === "" ||
      differenceB === "" ||
      !Number.isFinite(a) ||
      !Number.isFinite(b)
    ) {
      return null;
    }

    const average = (Math.abs(a) + Math.abs(b)) / 2;

    if (average === 0) {
      return 0;
    }

    return (Math.abs(a - b) / average) * 100;
  }, [differenceA, differenceB]);

  const changeDescription =
    percentChange === null
      ? undefined
      : percentChange > 0
        ? `${oldValue} increased to ${newValue}, which is a ${formatNumber(
            percentChange,
          )}% increase.`
        : percentChange < 0
          ? `${oldValue} decreased to ${newValue}, which is a ${formatNumber(
              Math.abs(percentChange),
            )}% decrease.`
          : "There is no percentage change.";

  return (
    <div className="space-y-8">
      <section className="tool-card">
        <h2 className="section-title">What is X% of Y?</h2>

        <p className="body-copy">Find a percentage of any number.</p>

        <div className="tool-grid tool-grid-2 mt-5">
          <NumberField
            label="Percentage"
            value={percent}
            onChange={setPercent}
            suffix="%"
          />

          <NumberField label="Number" value={ofNumber} onChange={setOfNumber} />
        </div>

        <ResultBox
          value={percentageOf}
          description={
            percentageOf === null
              ? undefined
              : `${percent}% of ${ofNumber} is ${formatNumber(percentageOf)}.`
          }
        />
      </section>

      <section className="tool-card">
        <h2 className="section-title">X is what percent of Y?</h2>

        <p className="body-copy">
          Find what percentage one number is of another.
        </p>

        <div className="tool-grid tool-grid-2 mt-5">
          <NumberField label="X" value={part} onChange={setPart} />

          <NumberField label="Y" value={whole} onChange={setWhole} />
        </div>

        <ResultBox
          value={whatPercent}
          description={
            whatPercent === null
              ? undefined
              : `${part} is ${formatNumber(whatPercent)}% of ${whole}.`
          }
        />
      </section>

      <section className="tool-card">
        <h2 className="section-title">Percentage increase or decrease</h2>

        <p className="body-copy">
          Calculate how much a value increased or decreased in percentage terms.
        </p>

        <div className="tool-grid tool-grid-2 mt-5">
          <NumberField
            label="Original value"
            value={oldValue}
            onChange={setOldValue}
          />

          <NumberField
            label="New value"
            value={newValue}
            onChange={setNewValue}
          />
        </div>

        <ResultBox value={percentChange} description={changeDescription} />
      </section>

      <section className="tool-card">
        <h2 className="section-title">Percentage difference</h2>

        <p className="body-copy">
          Compare two values without treating either one as the original value.
        </p>

        <div className="tool-grid tool-grid-2 mt-5">
          <NumberField
            label="First value"
            value={differenceA}
            onChange={setDifferenceA}
          />

          <NumberField
            label="Second value"
            value={differenceB}
            onChange={setDifferenceB}
          />
        </div>

        <ResultBox
          value={percentageDifference}
          description={
            percentageDifference === null
              ? undefined
              : `The percentage difference between ${differenceA} and ${differenceB} is ${formatNumber(
                  percentageDifference,
                )}%.`
          }
        />
      </section>
    </div>
  );
}
