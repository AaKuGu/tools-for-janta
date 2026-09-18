"use client";

import { useMemo, useState } from "react";

function formatNumber(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "—";

  return value.toLocaleString(undefined, {
    maximumFractionDigits: 2,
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
  label,
  value,
  description,
}: {
  label: string;
  value: number | null;
  description?: string;
}) {
  return (
    <div className="result-box">
      <p className="result-label">{label}</p>

      <p className="result-value">{formatNumber(value)}</p>

      {value !== null && description && (
        <p className="result-description">{description}</p>
      )}
    </div>
  );
}

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState("2000");
  const [discount, setDiscount] = useState("25");
  const [extraDiscount, setExtraDiscount] = useState("0");
  const [tax, setTax] = useState("0");

  const result = useMemo(() => {
    const price = Number(originalPrice);
    const discountPercent = Number(discount);
    const extraPercent = Number(extraDiscount);
    const taxPercent = Number(tax);

    if (
      originalPrice === "" ||
      discount === "" ||
      !Number.isFinite(price) ||
      !Number.isFinite(discountPercent) ||
      !Number.isFinite(extraPercent) ||
      !Number.isFinite(taxPercent) ||
      price < 0
    ) {
      return null;
    }

    const firstDiscountAmount = price * (discountPercent / 100);
    const priceAfterFirstDiscount = price - firstDiscountAmount;

    const extraDiscountAmount = priceAfterFirstDiscount * (extraPercent / 100);

    const priceAfterDiscounts = priceAfterFirstDiscount - extraDiscountAmount;

    const taxAmount = priceAfterDiscounts * (taxPercent / 100);
    const finalPrice = priceAfterDiscounts + taxAmount;

    const totalSavings = price - priceAfterDiscounts;

    return {
      finalPrice,
      totalSavings,
      priceAfterDiscounts,
      taxAmount,
    };
  }, [originalPrice, discount, extraDiscount, tax]);

  return (
    <section className="tool-card">
      <div className="tool-grid tool-grid-2">
        <NumberField
          label="Original price"
          value={originalPrice}
          onChange={setOriginalPrice}
        />

        <NumberField
          label="Discount"
          value={discount}
          onChange={setDiscount}
          suffix="%"
        />

        <NumberField
          label="Extra discount"
          value={extraDiscount}
          onChange={setExtraDiscount}
          suffix="%"
        />

        <NumberField
          label="Tax after discount"
          value={tax}
          onChange={setTax}
          suffix="%"
        />
      </div>

      <div className="tool-grid tool-grid-2 mt-6">
        <ResultBox
          label="Final price"
          value={result?.finalPrice ?? null}
          description={
            result
              ? `After discounts and tax, the final price is ${formatNumber(
                  result.finalPrice,
                )}.`
              : undefined
          }
        />

        <ResultBox
          label="You save"
          value={result?.totalSavings ?? null}
          description={
            result
              ? `You save ${formatNumber(
                  result.totalSavings,
                )} before tax is added.`
              : undefined
          }
        />
      </div>

      {result && (
        <div className="formula-box">
          <p>
            Price after discounts:{" "}
            <strong>{formatNumber(result.priceAfterDiscounts)}</strong>
          </p>

          <p className="mt-2">
            Tax added: <strong>{formatNumber(result.taxAmount)}</strong>
          </p>
        </div>
      )}
    </section>
  );
}
