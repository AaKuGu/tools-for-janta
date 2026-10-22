export const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$", locale: "en-US" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", locale: "en-IN" },
  { code: "EUR", name: "Euro", symbol: "€", locale: "en-US" },
  { code: "GBP", name: "British Pound", symbol: "£", locale: "en-US" },
  { code: "CAD", name: "Canadian Dollar", symbol: "CA$", locale: "en-US" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", locale: "en-US" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", locale: "en-US" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", locale: "en-US" },
] as const;

export type Currency = (typeof CURRENCIES)[number];
export type CurrencyCode = Currency["code"];

export const DEFAULT_CURRENCY: CurrencyCode = "INR";

export function getCurrency(code: CurrencyCode): Currency {
  return CURRENCIES.find((currency) => currency.code === code) ?? CURRENCIES[1];
}

/*
 * Display-only formatting. The numeric value is never converted;
 * only the symbol and digit grouping change with the selected currency.
 */
export function formatCurrency(
  value: number | null,
  code: CurrencyCode,
  maximumFractionDigits = 2,
) {
  if (value === null || !Number.isFinite(value)) {
    return "—";
  }

  const currency = getCurrency(code);

  const digits = Math.abs(value).toLocaleString(currency.locale, {
    maximumFractionDigits,
  });

  const isNegative = value < 0 && /[1-9]/.test(digits);
  const spacer = currency.code === "AED" ? " " : "";

  return `${isNegative ? "−" : ""}${currency.symbol}${spacer}${digits}`;
}
