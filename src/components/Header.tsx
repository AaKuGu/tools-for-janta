import Link from "next/link";
import { siteConfig } from "@/lib/site";
import Image from "next/image";

export default function Header() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-[var(--site-width)] items-center justify-between px-4 py-5">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label={`${siteConfig.name} home`}
        >
          <Image
            src="/toolnull-logo-v2.png"
            alt={siteConfig.name}
            width={180}
            height={60}
            priority
            className="h-auto w-[150px] sm:w-[170px]"
          />
        </Link>

        <nav className="flex items-center gap-5 sm:gap-8">
          {/* <Link
            href="/"
            className="relative py-2 text-[15px] font-semibold text-[var(--text-primary)]
                       after:absolute after:bottom-0 after:left-0 after:h-[2px]
                       after:w-0 after:bg-[var(--brand)]
                       after:transition-[width] after:duration-300
                       hover:after:w-full"
          >
            Tools
          </Link> */}

          <Link
            href="/about"
            className="relative py-2 text-[15px] font-semibold text-[var(--text-primary)]
                       after:absolute after:bottom-0 after:left-0 after:h-[2px]
                       after:w-0 after:bg-[var(--brand)]
                       after:transition-[width] after:duration-300
                       hover:after:w-full"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="relative py-2 text-[15px] font-semibold text-[var(--text-primary)]
                       after:absolute after:bottom-0 after:left-0 after:h-[2px]
                       after:w-0 after:bg-[var(--brand)]
                       after:transition-[width] after:duration-300
                       hover:after:w-full"
          >
            Contact
          </Link>

          <Link
            href="/"
            className="group relative hidden overflow-hidden rounded-[4px]
                       bg-[var(--brand)] px-6 py-3.5
                       text-sm font-bold uppercase tracking-[0.04em]
                       text-white sm:inline-flex"
          >
            <span
              className="absolute inset-0 -translate-x-full
                         bg-[var(--accent-green)]
                         transition-transform duration-300 ease-out
                         group-hover:translate-x-0"
            />

            <span className="relative z-10 text-white">Explore Tools</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
