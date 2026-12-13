import { createPageMetadata } from "@/lib/metadata";
import TextBehindImageEditor from "./TextBehindImageEditor";

export const metadata = createPageMetadata({
  title: "Text Behind Image Maker",
  description:
    "Place editable text behind a foreground subject in a photo using private, browser-based AI segmentation.",
  path: "/text-behind-image",
});

export default function TextBehindImagePage() {
  return (
    <main>
      <TextBehindImageEditor />
      <section className="site-container py-14 sm:py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-violet-700">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">
            Add text depth to any photo
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Upload a JPG, PNG or WebP image. Toolnull isolates the foreground subject
            in your browser and places it above your editable text while preserving
            the original background. Your image never leaves your device.
          </p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            <li className="rounded-lg border border-[var(--border)] bg-white p-4">
              <span className="text-sm font-bold text-violet-700">1</span>
              <p className="mt-2 text-sm leading-6 text-zinc-600">Upload an image and wait for foreground separation.</p>
            </li>
            <li className="rounded-lg border border-[var(--border)] bg-white p-4">
              <span className="text-sm font-bold text-violet-700">2</span>
              <p className="mt-2 text-sm leading-6 text-zinc-600">Edit the text, font, color, size, opacity and angle.</p>
            </li>
            <li className="rounded-lg border border-[var(--border)] bg-white p-4">
              <span className="text-sm font-bold text-violet-700">3</span>
              <p className="mt-2 text-sm leading-6 text-zinc-600">Drag directly on the canvas, then download a high-resolution PNG.</p>
            </li>
          </ol>
        </div>
      </section>
    </main>
  );
}
