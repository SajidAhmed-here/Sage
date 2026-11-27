import Link from "next/link";
import { IconArrow } from "./icons";

/** The page column. One width everywhere keeps every section edge aligned. */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Section heading: eyebrow, title, optional intro. Left-aligned or centred. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  id,
  center = false,
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  center?: boolean;
  action?: React.ReactNode;
}) {
  if (center) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="mt-3 text-3xl font-semibold leading-tight text-forest sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg text-char/70">{intro}</p>}
        {action && <div className="mt-6">{action}</div>}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="mt-3 text-3xl font-semibold leading-tight text-forest sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg text-char/70">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 font-medium text-deep hover:text-forest"
    >
      <span className="underline decoration-deep/30 decoration-1 underline-offset-[6px] group-hover:decoration-forest">
        {children}
      </span>
      <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Round tinted badge for an icon. */
export function IconBadge({ children, tone = "mist" }: { children: React.ReactNode; tone?: "mist" | "brass" }) {
  return (
    <span
      className={`icon-pop inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
        tone === "brass"
          ? "bg-brass/15 text-[#8a6224] group-hover:bg-brass group-hover:text-white"
          : "bg-mist text-deep group-hover:bg-deep group-hover:text-white"
      }`}
    >
      {children}
    </span>
  );
}
