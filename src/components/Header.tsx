"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { navItems, bookHref, bookLabel } from "@/lib/nav";

/** Minimal header: logo, centred links, outlined pill. Frosts on scroll. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => pathname === href;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-white/80 shadow-[0_8px_30px_-22px_rgba(18,48,42,0.4)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-20 max-w-[1240px] grid-cols-[1fr_auto] items-center gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex items-center justify-self-start" aria-label="Sage Education Consultancy, home">
          <Logo variant="mono" size="sm" />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-line bg-white/70 p-1 lg:flex" aria-label="Main">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isCurrent(item.href) ? "bg-deep text-white" : "text-char/75 hover:bg-mist hover:text-forest"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <Link href={bookHref} className="btn btn-pill-outline hidden min-h-11 px-5 text-sm sm:inline-flex">
            {bookLabel}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 text-forest hover:bg-mist lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeWidth={1.8} d={open ? "M6 18L18 6M6 6l12 12" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white lg:hidden">
          <nav className="mx-auto flex max-w-[1240px] flex-col px-5 py-4 sm:px-8" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className={`rounded-xl px-4 py-3.5 text-lg font-light ${
                  isCurrent(item.href) ? "bg-mist text-forest" : "text-char hover:bg-mist"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href={bookHref} onClick={() => setOpen(false)} className="btn btn-brass mt-4 w-full">
              {bookLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
