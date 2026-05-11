import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}) {
  return (
    <section className="texture-brown text-cream">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 fade-in">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1
          className="font-display text-4xl md:text-6xl text-cream max-w-4xl"
          style={{ fontWeight: 600, letterSpacing: "0.01em" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-lg text-cream/75 leading-relaxed">{subtitle}</p>
        )}
        {breadcrumb && (
          <nav className="mt-8 text-xs uppercase tracking-[0.22em] text-gold/80 flex items-center gap-2">
            <Link to="/" className="hover:text-gold">Home</Link>
            <ChevronRight size={12} />
            <span className="text-cream/60">{breadcrumb}</span>
          </nav>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center max-w-2xl mx-auto" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <span className={`gold-bar ${center ? "mx-auto" : ""}`} />
      <h2
        className="font-display text-3xl md:text-5xl text-text-primary"
        style={{ fontWeight: 500 }}
      >
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-text-muted leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export function CtaBanner({
  title = "Ready to Take the Next Step?",
  subtitle = "Schedule a consultation and let Attorney McClendon guide you forward with clarity and confidence.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="texture-brown">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2
          className="font-display text-3xl md:text-5xl text-cream"
          style={{ fontWeight: 500 }}
        >
          {title}
        </h2>
        <p className="mt-5 text-cream/75">{subtitle}</p>
        <div className="mt-8">
          <Link to="/contact" className="btn-gold">Schedule a Consultation</Link>
        </div>
      </div>
    </section>
  );
}
