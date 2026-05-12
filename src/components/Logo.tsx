import { Link } from "@tanstack/react-router";
import logoDark from "@/assets/logo.png";
import logoLight from "@/assets/logo-light.png";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link to="/" className="inline-flex items-center" aria-label="McClendon Law Office — Home">
      <img
        src={variant === "light" ? logoLight : logoDark}
        alt="McClendon Law Office"
        className="h-14 md:h-16 w-auto"
      />
    </Link>
  );
}
