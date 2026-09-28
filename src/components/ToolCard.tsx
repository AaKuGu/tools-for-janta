import Link from "next/link";
import type { Tool } from "@/lib/tools";

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={tool.slug}
      className="
        group relative block overflow-hidden
        border border-[var(--border)]
        bg-[var(--surface)]
        p-6
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[var(--brand)]
        hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]
      "
    >
      {/* Animated top accent */}
      <span
        className="
          absolute left-0 top-0
          h-[4px] w-full
          origin-left scale-x-0
          bg-[var(--brand)]
          transition-transform duration-300 ease-out
          group-hover:scale-x-100
        "
      />

      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-green)]">
        {tool.category}
      </p>

      <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--text-primary)]">
        {tool.name}
      </h3>

      <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
        {tool.description}
      </p>

      <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[var(--brand)]">
        Open tool
        <span className="transition-transform duration-300 group-hover:translate-x-1.5">
          →
        </span>
      </div>
    </Link>
  );
}
