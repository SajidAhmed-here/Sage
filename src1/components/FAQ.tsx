"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is the first call really free?",
    a: "Yes. Fifteen minutes, no charge, no obligation. If it’s useful we talk about next steps; if not, you’ve still got clearer thinking for free.",
  },
  {
    q: "Do you only push university?",
    a: "No. Higher study is one strong option for many people, but apprenticeships, higher technical routes and planned gap years are all on the table. We help you compare them honestly.",
  },
  {
    q: "I’m already in clearing / late to the party. Too late?",
    a: "Usually not. Clearing and late applications still have routes. Get in touch and we’ll see what’s realistic for your grades and timeline.",
  },
  {
    q: "Can my parents join the call?",
    a: "Absolutely. Many students prefer a joint first conversation so everyone hears the same information.",
  },
  {
    q: "Where do you work?",
    a: "We’re UK-based and work with college leavers across the country, mostly online with occasional in-person sessions in the West Midlands and surrounding areas.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 bg-cream"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-mid text-xs font-medium tracking-[0.24em] uppercase mb-3">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-deep"
          >
            Questions we get a lot
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-char hover:text-deep focus-visible:outline-none"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span
                      className={`shrink-0 text-mid transition-transform ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  hidden={!isOpen}
                  className="pb-5 text-muted text-[15px] leading-relaxed"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
