import type { ReactNode } from "react";

export type CalculatorTab<T extends string> = {
  id: T;
  label: ReactNode;
};

type CalculatorTabsProps<T extends string> = {
  items: CalculatorTab<T>[];
  active: T;
  onChange: (id: T) => void;
};

export default function CalculatorTabs<T extends string>({
  items,
  active,
  onChange,
}: CalculatorTabsProps<T>) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const isActive = active === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`
              group relative min-h-16
              overflow-hidden
              border px-4 py-3
              text-left text-sm font-semibold
              transition-all duration-300
              ${
                isActive
                  ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)]"
              }
            `}
          >
            <span className="relative z-10">{item.label}</span>

            {!isActive && (
              <span
                className="
                  absolute bottom-0 left-0
                  h-[3px] w-full
                  origin-left scale-x-0
                  bg-[var(--brand)]
                  transition-transform duration-300
                  group-hover:scale-x-100
                "
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
