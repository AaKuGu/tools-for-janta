"use client";

import { siteConfig } from "@/lib/site";
import { FormEvent, useState } from "react";

const WHATSAPP_NUMBER = siteConfig.contactNumber;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Feedback");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanMessage = message.trim();

    if (!cleanMessage) {
      return;
    }

    const whatsappMessage = [
      "Hello ToolsForJanta,",
      "",
      `Name: ${name.trim() || "Not provided"}`,
      `Topic: ${topic}`,
      "",
      cleanMessage,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-green)]">
          Send a message
        </p>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Contact us on WhatsApp
        </h2>

        <p className="mt-3 leading-7 text-[var(--text-secondary)]">
          Fill in the details below and we&apos;ll prepare the message for you.
          Nothing is submitted to our servers.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <label className="block">
          <span className="text-sm font-semibold text-[var(--text-primary)]">
            Your name
          </span>

          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Optional"
            className="
              mt-2 min-h-12 w-full
              border border-[var(--border)]
              bg-[var(--surface)]
              px-4 py-3
              text-[var(--text-primary)]
              outline-none
              transition
              placeholder:text-[var(--text-muted)]
              focus:border-[var(--brand)]
            "
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-[var(--text-primary)]">
            What is this about?
          </span>

          <select
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="
              mt-2 min-h-12 w-full
              border border-[var(--border)]
              bg-[var(--surface)]
              px-4 py-3
              text-[var(--text-primary)]
              outline-none
              transition
              focus:border-[var(--brand)]
            "
          >
            <option>Feedback</option>
            <option>Report a problem</option>
            <option>Suggest a tool</option>
            <option>Other</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-[var(--text-primary)]">
            Message
          </span>

          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={6}
            required
            placeholder="Write your message..."
            className="
              mt-2 w-full resize-y
              border border-[var(--border)]
              bg-[var(--surface)]
              px-4 py-3
              text-[var(--text-primary)]
              outline-none
              transition
              placeholder:text-[var(--text-muted)]
              focus:border-[var(--brand)]
            "
          />
        </label>

        <button
          type="submit"
          disabled={!message.trim()}
          className="
            group relative inline-flex
            overflow-hidden
            bg-[var(--brand)]
            px-7 py-4
            text-sm font-bold uppercase
            tracking-[0.05em]
            text-white
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <span
            className="
              absolute inset-0
              -translate-x-full
              bg-[var(--accent-green)]
              transition-transform duration-300 ease-out
              group-hover:translate-x-0
            "
          />

          <span className="relative z-10 flex items-center gap-3">
            Send on WhatsApp
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </span>
        </button>
      </form>

      <p className="mt-5 text-xs leading-5 text-[var(--text-muted)]">
        Clicking the button opens WhatsApp with your message pre-filled. The
        message is only sent after you confirm it inside WhatsApp.
      </p>
    </div>
  );
}
