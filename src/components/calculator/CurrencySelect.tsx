import { CURRENCIES, type CurrencyCode } from "@/lib/currency";

type CurrencySelectProps = {
  value: CurrencyCode;
  onChange: (value: CurrencyCode) => void;
};

export default function CurrencySelect({
  value,
  onChange,
}: CurrencySelectProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
      <label
        htmlFor="currency-select"
        className="text-sm font-semibold text-[var(--text-primary)]"
      >
        Currency
      </label>

      <select
        id="currency-select"
        value={value}
        onChange={(event) => onChange(event.target.value as CurrencyCode)}
        className="
          h-11 min-w-0 max-w-full
          border border-[var(--border)]
          bg-white
          px-3
          text-sm font-semibold
          text-[var(--text-primary)]
          outline-none
          transition-all duration-200
          hover:border-[var(--border-hover)]
          focus:border-[var(--brand)]
          focus:shadow-[0_0_0_3px_rgba(255,176,0,0.12)]
        "
      >
        {CURRENCIES.map((currency) => (
          <option key={currency.code} value={currency.code}>
            {currency.name} ({currency.code}) {currency.symbol}
          </option>
        ))}
      </select>

      <span className="text-xs text-[var(--text-muted)]">
        Display only — amounts are not converted.
      </span>
    </div>
  );
}
