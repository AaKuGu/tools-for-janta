import type { ReactNode } from "react";

export type CalculatorTab<T extends string> = {
  id: T;
  label: ReactNode;
};

type CalculatorTabsProps<T extends string> = {
  items: CalculatorTab<T>[];
  active: T;
  onChange: (id: T) => void;
  label?: string;
};

export default function CalculatorTabs<T extends string>({
  items,
  active,
  onChange,
  label = "calculation type",
}: CalculatorTabsProps<T>) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-[var(--text-secondary)]">
        <span className="sm:hidden">Swipe to choose a {label}</span>
        <span className="hidden sm:inline">Choose a {label}</span>
      </p>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
        {items.map((item) => {
          const isActive = active === item.id;

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(item.id)}
              className={`
              group relative min-h-[52px] min-w-[190px] shrink-0 sm:min-h-16 sm:min-w-0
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
    </div>
  );
}
