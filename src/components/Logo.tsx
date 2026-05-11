import { Link } from "@tanstack/react-router";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const colorClass = variant === "light" ? "text-cream" : "text-brown-dark";
  return (
    <Link to="/" className="inline-flex flex-col leading-none">
      <span
        className={`font-display text-2xl md:text-[26px] tracking-wide text-gold`}
        style={{ fontWeight: 600 }}
      >
        McClendon Law Office
      </span>
      <span className={`text-[10px] uppercase tracking-[0.25em] mt-1 ${colorClass} opacity-60`}>
        Logo coming soon
      </span>
    </Link>
  );
}
