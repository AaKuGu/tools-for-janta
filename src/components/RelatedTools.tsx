import ToolCard from "./ToolCard";
import type { Tool } from "@/lib/tools";

export default function RelatedTools({ tools }: { tools: Tool[] }) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold">Related tools</h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  );
}
