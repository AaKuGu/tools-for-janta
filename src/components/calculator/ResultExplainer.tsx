import type { ReactNode } from "react";

type ResultExplainerProps = {
  eyebrow?: string;
  title: string;
  result: string;
  formula?: string;
  explanation: string;
  children?: ReactNode;
};

export default function ResultExplainer({
  eyebrow = "Result explained",
  title,
  result,
  formula,
  explanation,
  children,
}: ResultExplainerProps) {
  return (
    <aside
      className="
        h-full
        bg-[var(--surface-soft)]
        p-6
        sm:p-7
        lg:p-8
      "
    >
      <p
        className="
          text-xs font-bold
          uppercase tracking-[0.18em]
          text-[var(--accent-green)]
        "
      >
        {eyebrow}
      </p>

      <h3
        className="
          mt-4
          text-xl font-bold
          leading-snug
          tracking-tight
          text-[var(--text-primary)]
          sm:text-2xl
        "
      >
        {title}
      </h3>

      <p
        className="
          mt-5
          break-words
          text-3xl font-extrabold
          leading-tight
          tracking-[-0.03em]
          text-[var(--brand)]
          sm:text-4xl
        "
      >
        {result}
      </p>

      {children && <div className="mt-6">{children}</div>}

      {formula && (
        <div
          className="
            mt-6
            border-l-[3px]
            border-[var(--brand)]
            bg-[var(--surface)]
            px-5 py-4
          "
        >
          <p
            className="
              break-words
              text-sm font-medium
              leading-7
              text-[var(--text-primary)]
              sm:text-base
            "
          >
            {formula}
          </p>
        </div>
      )}

      <p
        className="
          mt-6
          text-sm leading-7
          text-[var(--text-secondary)]
          sm:text-base sm:leading-8
        "
      >
        {explanation}
      </p>
    </aside>
  );
}
