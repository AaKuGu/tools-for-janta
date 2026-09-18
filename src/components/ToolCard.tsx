import Link from "next/link";
import type { Tool } from "@/lib/tools";

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={tool.slug}
      className="block rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-gray-400"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {tool.category}
      </p>

      <h3 className="mt-2 text-lg font-semibold text-gray-900">{tool.name}</h3>

      <p className="mt-2 text-sm leading-6 text-gray-600">{tool.description}</p>
    </Link>
  );
}
