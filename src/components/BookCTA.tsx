"use client";

import { useState, type FormEvent } from "react";

// Set this to your deployed Google Apps Script Web App URL.
// See /google-apps-script/README.md in this project for the 5-minute setup.
const SHEETS_WEBHOOK_URL = process.env.NEXT_PUBLIC_SHEETS_WEBHOOK_URL ?? "";

type Status = "idle" | "submitting" | "success" | "error";

export function BookCTA() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!SHEETS_WEBHOOK_URL) {
      // Not configured yet — tell the developer, not the visitor.
      console.error(
        "NEXT_PUBLIC_SHEETS_WEBHOOK_URL is not set. See /google-apps-script/README.md."
      );
      setStatus("error");
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");

    try {
      // Apps Script web apps don't reply with CORS headers, so the browser
      // can't read the response — that's fine, we just need the request to
      // land. "no-cors" + a text/plain body avoids a preflight OPTIONS
      // request (which Apps Script doesn't handle), so the POST goes
      // straight through.
      await fetch(SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
          submittedAt: new Date().toISOString(),
          source: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error("Sheets submission failed:", err);
      setStatus("error");
    }
  }

  return (
    <section
      id="book"
      className="py-20 sm:py-24 bg-deep text-cream"
      aria-labelledby="book-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-brass text-xs font-medium tracking-[0.24em] uppercase mb-4">
          Ready when you are
        </p>
        <h2
          id="book-heading"
          className="font-serif text-3xl sm:text-4xl font-semibold leading-tight"
        >
          Book a free 15-minute call
        </h2>
        <p className="mt-5 text-lg text-[#C6D8CC] max-w-xl mx-auto">
          Tell us a bit about where you’re at. We’ll reply within one working day
          with a couple of times that work.
        </p>

        <ul className="mt-6 flex flex-wrap justify-center gap-2.5" aria-label="What to expect">
          <li className="chip bg-white/10 border-white/15 text-[#EFEAE0]">
            <span aria-hidden="true">⏱️</span> Reply within 1 working day
          </li>
          <li className="chip bg-white/10 border-white/15 text-[#EFEAE0]">
            <span aria-hidden="true">🔒</span> No spam, ever
          </li>
        </ul>

        {status === "success" ? (
          <div
            role="status"
            className="mt-10 mx-auto max-w-md rounded-xl border border-brass/40 bg-white/5 p-8 text-center"
          >
            <p className="text-2xl" aria-hidden="true">✅</p>
            <p className="mt-3 font-serif text-xl font-semibold">You&rsquo;re in!</p>
            <p className="mt-2 text-[#C6D8CC] text-[15px]">
              Thanks — that&rsquo;s landed with us. We&rsquo;ll reply within one working
              day with a couple of times that work.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-5 text-sm underline underline-offset-2 text-[#C6D8CC] hover:text-cream"
            >
              Send another response
            </button>
          </div>
        ) : (
          <form
            className="mt-10 mx-auto max-w-md text-left space-y-4"
            onSubmit={handleSubmit}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#C6D8CC] mb-1.5">
                Your name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-cream placeholder:text-white/40 focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
                placeholder="First name is fine"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#C6D8CC] mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-cream placeholder:text-white/40 focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-[#C6D8CC] mb-1.5">
                Phone number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                inputMode="tel"
                autoComplete="tel"
                pattern="(\+?44\s?|0)[\d\s()-]{9,13}"
                aria-describedby="phone-hint"
                className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-cream placeholder:text-white/40 focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
                placeholder="07700 900123"
              />
              <p id="phone-hint" className="mt-1.5 text-xs text-[#8FA898]">
                UK mobile or landline. We only use this to ring you about your
                enquiry.
              </p>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#C6D8CC] mb-1.5">
                Where are you at right now? <span className="text-white/50">(optional)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-cream placeholder:text-white/40 focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass resize-y"
                placeholder="e.g. finishing Level 3, looking at nursing vs. something else…"
              />
            </div>

            {status === "error" && (
              <p role="alert" className="text-sm text-[#F4B4A8]">
                Something went wrong sending that — please try again, or email
                us directly below.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full inline-flex items-center justify-center rounded-full bg-brass px-7 py-3.5 text-base font-medium text-char hover:bg-[#B58235] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? "Sending…" : "Send & request a time"}
            </button>
          </form>
        )}

        <p className="mt-6 text-sm text-[#8FA898]">
          Prefer to skip the form? Email{" "}
          <a
            href="mailto:sageconsultuk@gmail.com"
            className="underline underline-offset-2 hover:text-cream"
          >
            sageconsultuk@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
