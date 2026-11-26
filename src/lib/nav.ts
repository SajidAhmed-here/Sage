/** Navigation — single source of truth for the header, mobile panel and footer. */

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "/courses", label: "Courses" },
  { href: "/who-we-help", label: "Who we help" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
];

/** The booking form lives at the end of the home page. */
export const bookHref = "/#book";
export const bookLabel = "Book a free call";
