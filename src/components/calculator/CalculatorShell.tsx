import type { ReactNode } from "react";

type CalculatorShellProps = {
  children: ReactNode;
  explainer: ReactNode;
};

export default function CalculatorShell({
  children,
  explainer,
}: CalculatorShellProps) {
  return (
    <section
      className="
        mt-4
        overflow-hidden
        border border-[var(--border)]
        bg-[var(--surface)]
      "
    >
      <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
        <div
          className="
            min-w-0
            p-5
            sm:p-7
            lg:p-8
          "
        >
          {children}
        </div>

        <div
          className="
            min-w-0
            border-t border-[var(--border)]
            lg:border-l lg:border-t-0
          "
        >
          {explainer}
        </div>
      </div>
    </section>
  );
}
