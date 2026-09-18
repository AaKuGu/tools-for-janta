// import ToolCard from "@/components/ToolCard";
// import { tools } from "@/lib/tools";

// export default function HomePage() {
//   const liveTools = tools.filter((tool) => tool.isLive);

//   return (
//     <main className="site-container py-14">
//       <section className="max-w-2xl">
//         <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
//           Simple online tools.
//         </h1>

//         <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">
//           Free calculators and useful tools designed to give you instant results
//           without signups or unnecessary steps.
//         </p>
//       </section>

//       <section className="mt-12">
//         <h2 className="text-2xl font-semibold">Popular tools</h2>

//         <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {liveTools.map((tool) => (
//             <ToolCard key={tool.slug} tool={tool} />
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

import ToolCard from "@/components/ToolCard";
import { tools } from "@/lib/tools";

export default function HomePage() {
  const liveTools = tools.filter((tool) => tool.isLive);

  return (
    <main>
      {/* HERO */}
      <section
        className="
          relative overflow-hidden
          bg-[linear-gradient(120deg,#10251f_0%,#111111_58%,#332b08_100%)]
          py-20 sm:py-28
        "
      >
        {/* Decorative yellow shape */}
        <div
          className="
            absolute -right-24 -top-32
            h-80 w-80 rounded-full
            bg-[var(--brand)] opacity-15 blur-3xl
          "
        />

        {/* Decorative green shape */}
        <div
          className="
            absolute -bottom-28 right-[20%]
            h-64 w-64 rounded-full
            bg-[var(--accent-green)] opacity-20 blur-3xl
          "
        />

        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[var(--brand)]" />

              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand)]">
                Free online tools
              </p>
            </div>

            {/* Heading */}
            <h1
              className="
    text-4xl font-extrabold leading-[1.06]
    tracking-[-0.045em]
    text-white
    sm:text-5xl lg:text-6xl
  "
            >
              Simple tools.
              <br />
              <span className="text-[var(--brand)]">Instant results.</span>
            </h1>

            {/* Description */}
            <p
              className="
                mt-6 max-w-2xl
                text-base leading-8
                text-white/75
                sm:text-lg
              "
            >
              Free calculators and everyday utilities designed to give you
              answers quickly — without signups, unnecessary steps, or
              complicated interfaces.
            </p>

            {/* CTA */}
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
                {/* Hover layer */}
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

                <span className="relative z-10 flex items-center gap-3">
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
