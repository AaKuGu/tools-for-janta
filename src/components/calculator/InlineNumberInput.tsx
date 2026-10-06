type InlineNumberInputProps = {
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  suffix?: string;
  prefix?: string;
  placeholder?: string;
  width?: "small" | "normal" | "wide";
};

export default function InlineNumberInput({
  value,
  onChange,
  ariaLabel,
  suffix,
  prefix,
  placeholder,
  width = "normal",
}: InlineNumberInputProps) {
  const widthClass = {
    small: "w-[92px] sm:w-28",
    normal: "w-[108px] sm:w-36",
    wide: "w-[124px] sm:w-40",
  }[width];

  return (
    <div className="relative inline-flex">
      {prefix && (
        <span
          className="
            pointer-events-none
            absolute left-3 top-1/2
            -translate-y-1/2
            text-base
            text-[var(--text-secondary)]
          "
        >
          {prefix}
        </span>
      )}

      <input
        type="number"
        inputMode="decimal"
        aria-label={ariaLabel}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`
          h-14 ${widthClass}
          border border-[var(--border)]
          bg-white
          px-3
          ${prefix ? "pl-8" : ""}
          ${suffix ? "pr-9 text-right" : ""}
          text-lg font-semibold
          text-[var(--text-primary)]
          outline-none
          transition-all duration-200
          placeholder:text-[var(--text-muted)]
          hover:border-[var(--border-hover)]
          focus:border-[var(--brand)]
          focus:shadow-[0_0_0_3px_rgba(255,176,0,0.12)]
        `}
      />

      {suffix && (
        <span
          className="
            pointer-events-none
            absolute right-3 top-1/2
            -translate-y-1/2
            text-base
            text-[var(--text-secondary)]
          "
        >
          {suffix}
        </span>
      )}
    </div>
  );
}
