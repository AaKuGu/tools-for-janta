"use client";

import { useMemo, useState } from "react";

import CalculatorShell from "@/components/calculator/CalculatorShell";
import CalculatorTabs from "@/components/calculator/CalculatorTabs";
import CurrencySelect from "@/components/calculator/CurrencySelect";
import InlineNumberInput from "@/components/calculator/InlineNumberInput";
import MiniBox from "@/components/calculator/MiniBox";
import ResultExplainer from "@/components/calculator/ResultExplainer";
import {
  DEFAULT_CURRENCY,
  formatCurrency,
  getCurrency,
  type CurrencyCode,
} from "@/lib/currency";

type DiscountMode = "percent" | "fixed";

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

const discountTabs = [
  {
    id: "percent" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <span>Price</span>
        <MiniBox />
        <span>with</span>
        <MiniBox />
        <span>% off</span>
      </span>
    ),
  },

  {
    id: "fixed" as const,
    label: (
      <span className="flex flex-wrap items-center gap-1.5">
        <span>Price</span>
        <MiniBox />
        <span>minus</span>
        <MiniBox />
      </span>
    ),
  },
];

export default function DiscountCalculator() {
  const [mode, setMode] = useState<DiscountMode>("percent");
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const money = (value: number | null, maximumFractionDigits = 2) =>
    formatCurrency(value, currency, maximumFractionDigits);
  const symbol = getCurrency(currency).symbol;

  const [originalPrice, setOriginalPrice] = useState("1000");

  const [discountPercent, setDiscountPercent] = useState("20");

  const [fixedDiscount, setFixedDiscount] = useState("200");

  const calculation = useMemo(() => {
    const price = parseNumber(originalPrice);

    if (price === null || price < 0) {
      return null;
    }

    if (mode === "percent") {
      const discount = parseNumber(discountPercent);

      if (discount === null || discount < 0) {
        return null;
      }

      /*
       * We cap the final price at zero.
       * So even if someone enters 150%,
       * the result does not become a negative price.
       */
      const rawDiscountAmount = (price * discount) / 100;

      const finalPrice = Math.max(price - rawDiscountAmount, 0);

      const discountAmount = price - finalPrice;

      const effectiveDiscount =
        price === 0 ? null : (discountAmount / price) * 100;

      return {
        originalPrice: price,
        discountAmount,
        finalPrice,
        effectiveDiscount,
      };
    }

    const discount = parseNumber(fixedDiscount);

    if (discount === null || discount < 0) {
      return null;
    }

    /*
     * A fixed discount cannot save more
     * than the original price.
     */
    const discountAmount = Math.min(discount, price);

    const finalPrice = price - discountAmount;

    const effectiveDiscount =
      price === 0 ? null : (discountAmount / price) * 100;

    return {
      originalPrice: price,
      discountAmount,
      finalPrice,
      effectiveDiscount,
    };
  }, [mode, originalPrice, discountPercent, fixedDiscount]);

  const formula =
    calculation === null
      ? undefined
      : mode === "percent"
        ? `min(${money(calculation.originalPrice, 10)} × ${discountPercent} ÷ 100, ${money(
            calculation.originalPrice,
            10,
          )}) = ${money(
            calculation.discountAmount,
          )} discount`
        : `${money(calculation.originalPrice, 10)} − ${money(
            calculation.discountAmount,
          )} = ${money(calculation.finalPrice)}`;

  const parsedPrice = parseNumber(originalPrice);
  const parsedPercent = parseNumber(discountPercent);
  const parsedFixedDiscount = parseNumber(fixedDiscount);

  const explanation =
    calculation === null
      ? "Enter valid values to calculate the discount."
      : mode === "percent"
        ? parsedPrice === 0
          ? `A ${discountPercent}% discount on an original price of ${money(0)} saves you ${money(0)}. The effective discount is not applicable because the original price is 0.`
          : parsedPercent !== null &&
              parsedPrice !== null &&
              (parsedPrice * parsedPercent) / 100 > parsedPrice
            ? `A ${discountPercent}% discount on ${money(calculation.originalPrice, 10)} would exceed the original price, so savings are capped at ${money(
                calculation.discountAmount,
              )}. The final price is ${money(calculation.finalPrice)}.`
            : `A ${discountPercent}% discount on ${money(calculation.originalPrice, 10)} saves you ${money(
                calculation.discountAmount,
              )}. The final price is ${money(calculation.finalPrice)}.`
        : parsedPrice === 0
          ? `A fixed discount on an original price of ${money(0)} saves you ${money(0)}. The effective discount is not applicable because the original price is 0.`
          : parsedFixedDiscount !== null &&
              parsedPrice !== null &&
              parsedFixedDiscount > parsedPrice
            ? `The fixed discount is capped at the original price of ${money(
                calculation.originalPrice,
              )}. You save ${money(
                calculation.discountAmount,
              )} and the final price is ${money(calculation.finalPrice)}.`
            : `A fixed discount of ${money(
                calculation.discountAmount,
              )} reduces the original price of ${money(calculation.originalPrice, 10)} to ${money(
                calculation.finalPrice,
              )}.`;

  return (
    <div>
      {/* DISCOUNT MODE TABS */}
      <CalculatorTabs items={discountTabs} active={mode} onChange={setMode} />

      <CalculatorShell
        explainer={
          <ResultExplainer
            title="Final price after discount"
            result={money(calculation?.finalPrice ?? null)}
            formula={formula}
            explanation={explanation}
          >
            {calculation && (
              <div className="grid gap-3 sm:grid-cols-2">
                {/* SAVINGS */}
                <div className="bg-[var(--surface)] p-4">
                  <p
                    className="
                      text-xs font-semibold
                      uppercase tracking-[0.12em]
                      text-[var(--text-muted)]
                    "
                  >
                    You save
                  </p>

                  <p
                    className="
                      mt-2
                      text-xl font-bold
                      text-[var(--text-primary)]
                    "
                  >
                    {money(calculation.discountAmount)}
                  </p>
                </div>

                {/* EFFECTIVE DISCOUNT */}
                <div className="bg-[var(--surface)] p-4">
                  <p
                    className="
                      text-xs font-semibold
                      uppercase tracking-[0.12em]
                      text-[var(--text-muted)]
                    "
                  >
                    Effective discount
                  </p>

                  <p
                    className="
                      mt-2
                      text-xl font-bold
                      text-[var(--text-primary)]
                    "
                  >
                    {calculation.effectiveDiscount === null
                      ? "N/A"
                      : `${formatNumber(calculation.effectiveDiscount)}%`}
                  </p>
                </div>
              </div>
            )}
          </ResultExplainer>
        }
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        {/* PERCENT DISCOUNT MODE */}
        {mode === "percent" && (
          <>
            <p className="mb-7 text-sm leading-6 text-[var(--text-secondary)]">
              Enter the original price and the discount percentage.
            </p>

            <div
              className="
                flex flex-wrap
                items-center
                gap-x-3 gap-y-4
                text-xl font-medium
                text-[var(--text-primary)]
                sm:text-2xl
              "
            >
              <span className="whitespace-nowrap">Price</span>

              <InlineNumberInput
                value={originalPrice}
                onChange={setOriginalPrice}
                ariaLabel="Original price"
                prefix={symbol}
                width="wide"
              />

              <span className="whitespace-nowrap">with</span>

              <InlineNumberInput
                value={discountPercent}
                onChange={setDiscountPercent}
                ariaLabel="Discount percentage"
                suffix="%"
                width="small"
              />

              <span className="whitespace-nowrap">off</span>
            </div>
          </>
        )}

        {/* FIXED DISCOUNT MODE */}
        {mode === "fixed" && (
          <>
            <p className="mb-7 text-sm leading-6 text-[var(--text-secondary)]">
              Enter the original price and the amount you want to subtract.
            </p>

            <div
              className="
                flex flex-wrap
                items-center
                gap-x-3 gap-y-4
                text-xl font-medium
                text-[var(--text-primary)]
                sm:text-2xl
              "
            >
              <span className="whitespace-nowrap">Price</span>

              <InlineNumberInput
                value={originalPrice}
                onChange={setOriginalPrice}
                ariaLabel="Original price"
                prefix={symbol}
                width="wide"
              />

              <span className="whitespace-nowrap">minus</span>

              <InlineNumberInput
                value={fixedDiscount}
                onChange={setFixedDiscount}
                ariaLabel="Fixed discount amount"
                prefix={symbol}
                width="wide"
              />

              <span className="whitespace-nowrap">discount</span>
            </div>
          </>
        )}
      </CalculatorShell>
    </div>
  );
}
