"use client";

import { useState } from "react";
import { Container, TextLink } from "./ui";
import { Headline, Kicker } from "./sections";
import { faqs as allFaqs } from "@/lib/faqs";

export function FAQ({
  limit,
  heading = true,
}: {
  /** Show only the first N questions (home page). */
  limit?: number;
  heading?: boolean;
}) {
  const items = limit ? allFaqs.slice(0, limit) : allFaqs;
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section aria-labelledby={heading ? "faq-heading" : undefined} className="bg-white py-20 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        {heading && (
          <div className="lg:col-span-4">
            <Kicker>FAQ</Kicker>
            <Headline id="faq-heading" line1="Questions" line2="people ask us." className="mt-3" />
            <p className="mt-5 text-char/65">Including the awkward ones about money and guarantees.</p>
            {limit && (
              <div className="mt-6">
                <TextLink href="/faq">See all questions</TextLink>
              </div>
            )}
          </div>
        )}

        <div className={heading ? "lg:col-span-8" : "mx-auto w-full max-w-3xl lg:col-span-12"}>
          <ul className="space-y-3">
            {items.map((item) => {
              const isOpen = open === item.id;
              return (
                <li
                  key={item.id}
                  id={item.id}
                  className={`scroll-mt-28 rounded-xl border transition-colors ${
                    isOpen ? "border-pale bg-mist" : "border-line bg-white"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpen(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-[17px] font-medium text-forest">{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen ? "bg-deep text-white" : "bg-mist text-deep"
                        }`}
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                          <path d="M5 12h14" />
                          {!isOpen && <path d="M12 5v14" />}
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    hidden={!isOpen}
                    className="px-6 pb-6"
                  >
                    <p className="max-w-[64ch] text-char/75">{item.a}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
