import ToolCard from "@/components/ToolCard";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { tools } from "@/lib/tools";

export const metadata = createPageMetadata({
  title: { absolute: `${siteConfig.name} - Free Online Tools` },
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const liveTools = tools.filter((tool) => tool.isLive);

  return (
    <main>
      {/* HERO */}
      <section
        className="
    relative overflow-hidden
    bg-[linear-gradient(135deg,#fffdf7_0%,#fff8e7_55%,#f4fbf7_100%)]
    py-20 sm:py-28
  "
      >
        {/* Decorative yellow glow */}
        <div
          className="
      absolute -right-24 -top-24
      h-80 w-80 rounded-full
      bg-[var(--brand)] opacity-10 blur-3xl
    "
        />

        {/* Decorative green glow */}
        <div
          className="
      absolute -bottom-20 right-[18%]
      h-72 w-72 rounded-full
      bg-[var(--accent-green)] opacity-10 blur-3xl
    "
        />

        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[var(--brand)]" />

              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand)]">
                Free online tools
              </p>
            </div>

            <h1
              className="
          text-4xl font-extrabold leading-[1.06]
          tracking-[-0.045em]
          text-[var(--text-primary)]
          sm:text-5xl lg:text-6xl
        "
            >
              Simple tools.
              <br />
              <span className="text-[var(--brand)]">Instant results.</span>
            </h1>

            <p
              className="
          mt-5 max-w-2xl
          text-base leading-8
          text-[var(--text-secondary)]
          sm:text-lg
        "
            >
              Free calculators and everyday utilities designed to give you
              answers quickly — without signups, unnecessary steps, or
              complicated interfaces.
            </p>

            <div className="mt-9">
              <a
                href="#tools"
                className="
            group relative inline-flex
            overflow-hidden
            bg-[var(--brand)]
            px-7 py-4
            text-sm font-bold uppercase
            tracking-[0.05em]
            text-white
          "
              >
                <span
                  className="
              absolute inset-0
              -translate-x-full
              bg-[var(--accent-green)]
              transition-transform
              duration-300 ease-out
              group-hover:translate-x-0
            "
                />

                <span className="relative z-10 flex items-center gap-3 text-white">
                  Explore Tools
                  <span
                    className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
                  >
                    →
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="site-container py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent-green)]">
            Useful tools
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Popular tools
          </h2>

          <p className="mt-3 leading-7 text-[var(--text-secondary)]">
            Quick tools for everyday calculations and common tasks.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {liveTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
    </main>
  );
}
