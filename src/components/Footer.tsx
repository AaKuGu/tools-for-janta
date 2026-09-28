import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface-soft)]">
      <div className="mx-auto max-w-[var(--site-width)] px-4 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              <span className="text-[var(--accent-green)]">
                {siteConfig.nameParts[0]}
              </span>
              <span className="text-[var(--brand)]">
                {siteConfig.nameParts[1]}
              </span>
            </p>

            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
              {siteConfig.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/about"
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand)]"
            >
              About
            </Link>

            <Link
              href="/privacy"
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand)]"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand)]"
            >
              Terms
            </Link>

            <Link
              href="/contact"
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand)]"
            >
              Contact
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-[var(--border)] pt-5">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
