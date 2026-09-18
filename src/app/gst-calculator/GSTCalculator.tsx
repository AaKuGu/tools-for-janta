"use client";

import { useMemo, useState } from "react";

function formatNumber(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "—";

  return value.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  });
}

export default function GSTCalculator() {
  const [amount, setAmount] = useState("1000");
  const [gstRate, setGstRate] = useState("18");
  const [mode, setMode] = useState<"add" | "remove">("add");

  const result = useMemo(() => {
    const baseAmount = Number(amount);
    const rate = Number(gstRate);

    if (
      amount === "" ||
      gstRate === "" ||
      !Number.isFinite(baseAmount) ||
      !Number.isFinite(rate) ||
      baseAmount < 0 ||
      rate < 0
    ) {
      return null;
    }

    if (mode === "add") {
      const gstAmount = baseAmount * (rate / 100);
      const finalAmount = baseAmount + gstAmount;

      return {
        baseAmount,
        gstAmount,
        finalAmount,
        cgst: gstAmount / 2,
        sgst: gstAmount / 2,
      };
    }

    const taxableAmount = baseAmount / (1 + rate / 100);
    const gstAmount = baseAmount - taxableAmount;

    return {
      baseAmount: taxableAmount,
      gstAmount,
      finalAmount: baseAmount,
      cgst: gstAmount / 2,
      sgst: gstAmount / 2,
    };
  }, [amount, gstRate, mode]);

  return (
    <section className="tool-card">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMode("add")}
          className={
            mode === "add"
              ? "primary-button"
              : "rounded-[var(--radius-md)] border border-[var(--border)] px-4 py-3"
          }
        >
          Add GST
        </button>

        <button
          type="button"
          onClick={() => setMode("remove")}
          className={
            mode === "remove"
              ? "primary-button"
              : "rounded-[var(--radius-md)] border border-[var(--border)] px-4 py-3"
          }
        >
          Remove GST
        </button>
      </div>

      <div className="tool-grid tool-grid-2 mt-6">
        <label className="tool-label">
          <span>
            {mode === "add" ? "Amount before GST" : "Amount including GST"}
          </span>

          <input
            type="number"
            inputMode="decimal"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="tool-input"
          />
        </label>

        <label className="tool-label">
          <span>GST rate</span>

          <div className="input-with-suffix">
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={gstRate}
              onChange={(e) => setGstRate(e.target.value)}
              className="tool-input"
            />

            <span className="input-suffix">%</span>
          </div>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {["5", "12", "18", "28"].map((rate) => (
          <button
            key={rate}
            type="button"
            onClick={() => setGstRate(rate)}
            className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm hover:border-[var(--border-hover)]"
          >
            {rate}%
          </button>
        ))}
      </div>

      {result && (
        <>
          <div className="tool-grid tool-grid-2 mt-6">
            <div className="result-box">
              <p className="result-label">Amount before GST</p>

              <p className="result-value">{formatNumber(result.baseAmount)}</p>
            </div>

            <div className="result-box">
              <p className="result-label">GST amount</p>

              <p className="result-value">{formatNumber(result.gstAmount)}</p>
            </div>

            <div className="result-box">
              <p className="result-label">Final amount</p>

              <p className="result-value">{formatNumber(result.finalAmount)}</p>
            </div>

            <div className="result-box">
              <p className="result-label">GST rate</p>

              <p className="result-value">{gstRate}%</p>
            </div>
          </div>

          <div className="formula-box">
            <p>
              CGST: <strong>{formatNumber(result.cgst)}</strong>
            </p>

            <p className="mt-2">
              SGST: <strong>{formatNumber(result.sgst)}</strong>
            </p>
          </div>
        </>
      )}
    </section>
  );
}
