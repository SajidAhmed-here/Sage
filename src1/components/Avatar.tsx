// A colourful initials badge for testimonial cards. Rotates through the
// brand's palette (deep, mid, brass, pop) so a wall of names doesn't feel
// monotone, without relying on stock headshots attached to invented names.
const palette = [
  { bg: "#2F4A3C", fg: "#F6F4EF" }, // deep
  { bg: "#C6913E", fg: "#1F2422" }, // brass
  { bg: "#6E56CF", fg: "#F6F4EF" }, // pop
  { bg: "#5C8570", fg: "#F6F4EF" }, // mid
];

function hashName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function Avatar({
  name,
  size = 40,
}: {
  name: string;
  size?: number;
}) {
  const initial = name.trim().charAt(0).toUpperCase();
  const colors = palette[hashName(name) % palette.length];

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-serif font-semibold"
      style={{
        width: size,
        height: size,
        background: colors.bg,
        color: colors.fg,
        fontSize: size * 0.42,
      }}
      aria-hidden="true"
    >
      {initial}
    </span>
  );
}
