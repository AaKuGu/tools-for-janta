import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import ContactForm from "./ContactForm";

export const metadata = createPageMetadata({
  title: "Contact ToolNull",
  description:
    "Contact ToolNull for creator tool suggestions, feedback, and support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="site-container py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-violet-700">
            Contact
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s build better creator tools.
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Have a feature request, bug report, or question? Send us an email.
          </p>
          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-white p-6">
            <h2 className="font-bold">Email us</h2>
            <a
              className="mt-3 block break-all font-semibold text-violet-700 underline"
              href={`mailto:${siteConfig.contactEmail}`}
            >
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </main>
  );
}