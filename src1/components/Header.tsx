"use client";

import { useState } from "react";
import { Logo } from "./Logo";

const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#support", label: "What we do" },
  { href: "#campus-life", label: "Campus life" },
  { href: "#stories", label: "Stories" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F6F4EF] border-b border-[rgba(47,74,60,0.12)]">
      {/* Full-bleed bar – no max-width constraint on the background itself */}
      <div className="w-full">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[72px] items-center justify-between gap-4">
            {/* Logo – never clipped */}
            <a
              href="#top"
              className="shrink-0 flex items-center focus-visible:outline-offset-4"
            >
              <Logo variant="mono" size="sm" />
            </a>

            {/* Desktop nav – full right side */}
            <nav
              className="hidden md:flex items-center gap-8"
              aria-label="Main"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#4a544f] hover:text-[#2F4A3C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#book"
                className="inline-flex items-center justify-center rounded-full bg-[#2F4A3C] px-5 py-2.5 text-sm font-medium text-[#F6F4EF] hover:bg-[#263E32] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6913E] focus-visible:outline-offset-2"
              >
                Book a free call
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-[#2F4A3C] hover:bg-[#E4EAE2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6913E]"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              <span className="sr-only">
                {open ? "Close menu" : "Open menu"}
              </span>
              {open ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel – also full width */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden w-full border-t border-[rgba(47,74,60,0.12)] bg-[#F6F4EF]"
        >
          <nav
            className="mx-auto max-w-6xl flex flex-col px-4 py-4 gap-1"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 text-base font-medium text-[#1F2422] hover:bg-[#E4EAE2]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#2F4A3C] px-5 py-3 text-base font-medium text-[#F6F4EF]"
              onClick={() => setOpen(false)}
            >
              Book a free call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
