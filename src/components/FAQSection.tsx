export type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  items: FAQItem[];
  title?: string;
};

export default function FAQSection({
  items,
  title = "Frequently asked questions",
}: FAQSectionProps) {
  return (
    <section className="section">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-green)]">
        FAQ
      </p>

      <h2 className="section-title mt-2">{title}</h2>

      <div className="mt-6 border-t border-[var(--border)]">
        {items.map((item, index) => (
          <details
            key={item.question}
            className="group border-b border-[var(--border)]"
          >
            <summary
              className="
                flex cursor-pointer list-none
                items-center justify-between gap-6
                py-5
                text-left
                font-semibold
                text-[var(--text-primary)]
                transition-colors duration-200
                hover:text-[var(--accent-green)]
                [&::-webkit-details-marker]:hidden
              "
            >
              <span>{item.question}</span>

              <span
                className="
                  flex h-8 w-8 shrink-0
                  items-center justify-center
                  bg-[var(--surface-soft)]
                  text-lg font-medium
                  text-[var(--text-primary)]
                  transition-all duration-300
                  group-open:rotate-45
                  group-open:bg-[var(--brand)]
                  group-open:text-white
                "
                aria-hidden="true"
              >
                +
              </span>
            </summary>

            <div className="pb-5 pr-12">
              <p className="leading-7 text-[var(--text-secondary)]">
                {item.answer}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
