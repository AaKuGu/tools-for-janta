import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-main">
          <div>
            <p className="font-semibold">{siteConfig.name}</p>

            <p className="body-copy">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="site-footer-links">
            <Link href="/about" className="site-footer-link">
              About
            </Link>

            <Link href="/privacy" className="site-footer-link">
              Privacy
            </Link>

            <Link href="/terms" className="site-footer-link">
              Terms
            </Link>

            <Link href="/contact" className="site-footer-link">
              Contact
            </Link>
          </div>
        </div>

        <p className="site-footer-copy">
          © {new Date().getFullYear()} {siteConfig.name}.
        </p>
      </div>
    </footer>
  );
}