type DateInputProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  max?: string;
  min?: string;
};

export default function DateInput({
  id,
  value,
  onChange,
  max,
  min,
}: DateInputProps) {
  return (
    <input
      id={id}
      type="date"
      value={value}
      max={max}
      min={min}
      onChange={(event) => onChange(event.target.value)}
      className="
        h-14
        w-full max-w-[220px]
        border border-[var(--border)]
        bg-white
        px-4
        text-base font-semibold
        text-[var(--text-primary)]
        outline-none
        transition-all duration-200
        hover:border-[var(--border-hover)]
        focus:border-[var(--brand)]
        focus:shadow-[0_0_0_3px_rgba(255,176,0,0.12)]
      "
    />
  );
}
