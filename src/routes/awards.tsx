import { createFileRoute } from "@tanstack/react-router";
import { Award, Scale, Star, Users, GraduationCap, Lightbulb, HeartHandshake, TrendingUp, ShieldCheck } from "lucide-react";
import { PageHero, SectionHeading } from "../components/PageHero";

export const Route = createFileRoute("/awards")({
  head: () => ({
    meta: [
      { title: "Awards & Recognition — McClendon Law Office" },
      {
        name: "description",
        content:
          "Honors and distinctions earned by Attorney LaTri-c-ea McClendon, including Top 100 Black Lawyers in Rhode Island and Best Lawyers: Ones to Watch®.",
      },
      { property: "og:title", content: "Awards & Recognition" },
      { property: "og:description", content: "Excellence Recognized. Service Honored. Leadership Proven." },
    ],
  }),
  component: AwardsPage,
});

function AwardsPage() {
  return (
    <>
      <PageHero
        eyebrow="Excellence Recognized. Service Honored. Leadership Proven."
        title="Awards & Recognition"
        breadcrumb="Awards"
      />

      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-text-primary/85 leading-relaxed text-lg">
            Attorney LaTricea McClendon's work has been consistently recognized for its impact,
            integrity, and commitment to justice. Her awards reflect not only her legal skill, but
            also her dedication to clients, communities, and the systems she serves.
          </p>
          <span className="gold-divider" />
        </div>
      </section>

      {/* PROFESSIONAL HONORS */}
      <section className="py-24 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading title="Professional Honors" eyebrow="Distinguished Recognition" />
          <div className="mt-14 space-y-6">
            {[
              {
                icon: Award,
                title: "Top 100 Black Lawyers in Rhode Island",
                year: "2025",
                desc: "A statewide honor recognizing exceptional legal professionals who demonstrate outstanding leadership, advocacy, and service within the legal community.",
              },
              {
                icon: Scale,
                title: "Best Lawyers: Ones to Watch® — Alternative Dispute Resolution",
                year: "2022 – 2025",
                desc: "Awarded annually to early-career attorneys exhibiting professional excellence in their practice areas. Attorney McClendon has been recognized multiple years for her work in dispute resolution and negotiation.",
              },
              {
                icon: Star,
                title: "Rhode Island Super Lawyers — Rising Stars",
                year: "2022 – 2024",
                desc: "An honor reserved for no more than 2.5% of attorneys in each state. This recognition highlights Attorney McClendon's skill, professionalism, and strong reputation among peers and clients.",
              },
            ].map((a) => (
              <div
                key={a.title}
                className="border border-gold/50 bg-cream p-8 md:p-10 grid md:grid-cols-[80px_1fr_auto] gap-6 items-start"
              >
                <a.icon className="text-gold" size={48} strokeWidth={1.25} />
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-text-primary" style={{ fontWeight: 500 }}>
                    {a.title}
                  </h3>
                  <p className="mt-3 text-text-primary/80 leading-relaxed">{a.desc}</p>
                </div>
                <div className="md:text-right">
                  <span className="text-gold font-medium tracking-wide">{a.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP & SERVICE */}
      <section className="py-24 bg-bg-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading title="Leadership & Service Distinctions" eyebrow="Service Beyond Practice" />
          <div className="mt-12 space-y-4">
            {[
              {
                icon: HeartHandshake,
                title: "Board Member — Justice Assistance",
                year: "2024 – Present",
                desc: "Recognized for her commitment to supporting justice-involved individuals through access to employment, housing, behavioral health services, and financial literacy resources.",
              },
              {
                icon: Users,
                title: "First Vice President — Kappa Phi Zeta Chapter, Zeta Phi Beta Sorority, Inc.",
                year: "2024 – Present",
              },
              {
                icon: Users,
                title: "Parliamentarian — Kappa Phi Zeta Chapter",
                year: "2019 – 2024",
              },
            ].map((it) => (
              <div key={it.title} className="bg-warm-white border-l-4 border-gold p-6 md:p-8 flex gap-5 items-start">
                <it.icon className="text-gold flex-shrink-0 mt-1" size={26} strokeWidth={1.5} />
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl text-text-primary" style={{ fontWeight: 500 }}>
                      {it.title}
                    </h3>
                    <span className="text-sm text-gold tracking-wide">{it.year}</span>
                  </div>
                  {it.desc && <p className="mt-2 text-text-primary/80 leading-relaxed">{it.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMIC */}
      <section className="py-24 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading title="Academic & Professional Achievements" eyebrow="Continued Learning" />
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {[
              {
                icon: GraduationCap,
                title: "Harvard Law School — Program on Negotiation",
                desc: "Completion of the Negotiation Essentials Certificate, demonstrating advanced training in negotiation strategy and conflict resolution.",
              },
              {
                icon: Lightbulb,
                title: "21st Century Innovative Leadership Certificate",
                desc: "Awarded by Carolina Christian College for leadership development and organizational innovation.",
              },
            ].map((c) => (
              <div key={c.title} className="card-warm">
                <c.icon className="text-gold mb-5" size={32} strokeWidth={1.5} />
                <h3 className="font-display text-xl text-text-primary mb-3" style={{ fontWeight: 500 }}>
                  {c.title}
                </h3>
                <p className="text-text-primary/80 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="py-24 bg-bg-section text-center">
        <div className="mx-auto max-w-4xl px-6">
          <span className="gold-bar mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl text-text-primary" style={{ fontWeight: 500 }}>
            A Commitment to Excellence
          </h2>
          <p className="mt-6 text-text-primary/85 leading-relaxed">
            These honors reflect Attorney McClendon's unwavering dedication to:
          </p>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, label: "High-quality legal advocacy" },
              { icon: Scale, label: "Ethical leadership" },
              { icon: HeartHandshake, label: "Community-centered service" },
              { icon: TrendingUp, label: "Continuous professional growth" },
            ].map((p) => (
              <div key={p.label} className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center bg-warm-white">
                  <p.icon className="text-gold" size={24} strokeWidth={1.5} />
                </div>
                <p className="text-sm text-text-primary font-medium">{p.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-text-primary/80 leading-relaxed italic">
            Her work continues to be shaped by a deep belief in fairness, clarity, and meaningful
            progress for individuals and institutions alike.
          </p>
        </div>
      </section>
    </>
  );
}
