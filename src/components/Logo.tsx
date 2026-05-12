import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link to="/" className="inline-flex items-center" aria-label="McClendon Law Office — Home">
      <img
        src={logo}
        alt="McClendon Law Office"
        className={`h-14 md:h-16 w-auto ${variant === "light" ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
