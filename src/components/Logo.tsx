import React from "react";

type LogoProps = {
  variant?: "dark" | "light" | "mono";
  className?: string;
  showWordmark?: boolean;
  /** Compact size for the sticky header */
  size?: "sm" | "md";
};

/**
 * Sage mark: three ascending bars + brass dot.
 * Matches the brand application deck.
 * Sized so nothing gets clipped in the header.
 */
export function Logo({
  variant = "mono",
  className = "",
  showWordmark = true,
  size = "sm",
}: LogoProps) {
  const bars =
    variant === "dark" || variant === "light" ? "#F6F4EF" : "#2F4A3C";
  const word =
    variant === "dark" || variant === "light" ? "#F6F4EF" : "#1F2422";
  const desc =
    variant === "dark"
      ? "#C6D8CC"
      : variant === "light"
        ? "#F6F4EF"
        : "#5C8570";
  const dot = "#C6913E";

  // Compact for header so it never looks cut off
  const markW = size === "sm" ? 28 : 36;
  const markH = size === "sm" ? 44 : 56;
  const titleClass =
    size === "sm"
      ? "font-serif text-lg font-semibold tracking-tight leading-none"
      : "font-serif text-xl font-semibold tracking-tight leading-none";
  const subClass =
    size === "sm"
      ? "text-[9px] font-medium tracking-[0.14em] uppercase mt-0.5 leading-none"
      : "text-[10px] font-medium tracking-[0.14em] uppercase mt-0.5 leading-none";

  return (
    <div
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="Sage Education Consultancy"
    >
      {/* Explicit overflow visible so the brass dot is never clipped */}
      <svg
        width={markW}
        height={markH}
        viewBox="0 0 60 94"
        fill="none"
        aria-hidden="true"
        className="shrink-0 overflow-visible"
        style={{ overflow: "visible" }}
      >
        <rect x="0" y="64" width="15" height="30" rx="7.5" fill={bars} />
        <rect x="22.5" y="44" width="15" height="50" rx="7.5" fill={bars} />
        <rect x="45" y="24" width="15" height="70" rx="7.5" fill={bars} />
        <circle cx="52.5" cy="8.25" r="8.25" fill={dot} />
      </svg>

      {showWordmark && (
        <div className="flex flex-col justify-center">
          <span className={titleClass} style={{ color: word }}>
            Sage
          </span>
          <span className={subClass} style={{ color: desc }}>
            Education Consultancy
          </span>
        </div>
      )}
    </div>
  );
}
