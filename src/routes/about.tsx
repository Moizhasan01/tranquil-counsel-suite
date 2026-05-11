import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Gavel, Award } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { PhotoPlaceholder } from "../components/PhotoPlaceholder";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Attorney McClendon — McClendon Law Office" },
      {
        name: "description",
        content:
          "Learn about Attorney LaTri-c-ea McClendon, Esq.: her biography, credentials, philosophy, and community commitment.",
      },
      { property: "og:title", content: "About Attorney McClendon" },
      { property: "og:description", content: "Experienced. Compassionate. Strategically Focused." },
    ],
  }),
  component: AboutPage,
});

const bio = [
  "LaTri-c-ea McClendon, Esq., is a seasoned legal professional with nearly 11 years of experience in alternative dispute resolution, strategic legal consulting, family law, and court monitoring. She is known for her calm, analytical approach to complex legal challenges and her ability to guide clients and institutions toward clear, sustainable solutions.",
  "For seven years, Attorney McClendon served in a federal court-appointed monitoring role, evaluating compliance with court orders governing mental health care across more than 30 correctional facilities in California. She conducted in-depth legal analysis, drafted court-facing reports, and led multidisciplinary teams of attorneys, clinicians, and subject-matter experts. Her work required interpreting federal and state law, assessing constitutional adequacy, and offering strategic recommendations in high-stakes environments.",
  "Her earlier legal practice was rooted in family law, where she represented clients in restraining orders, custody matters, and divorce proceedings. She has appeared in numerous contested hearings, advocating for vulnerable families and helping clients navigate emotionally charged disputes with clarity and compassion.",
  "Attorney McClendon also brings extensive experience in driver's license reinstatement, expungement, and record sealing, having helped hundreds of individuals remove civil legal barriers that prevented them from accessing employment, housing, and financial stability. She has drafted a significant volume of motions, taught community legal education workshops, and empowered clients with the knowledge needed to move forward with confidence.",
  "Her approach to legal strategy is shaped by an early life experience: at age 18, she dove aboard a submarine, learning two lessons that continue to guide her — things are not always what they seem, and there is great power in tranquility. These insights influence her ability to look beneath the surface, remain steady under pressure, and make thoughtful decisions that drive meaningful outcomes.",
  "A dedicated advocate for victims of domestic violence and underserved communities, Attorney McClendon also serves on the Board of Directors for Justice Assistance, a nonprofit supporting justice-involved individuals with employment, housing, behavioral health, and financial literacy resources.",
  "Her professional excellence has been recognized widely. She was named one of the Top 100 Black Lawyers in Rhode Island (2025), honored as a Best Lawyers: Ones to Watch® in Alternative Dispute Resolution (2022–2025), and featured in the Rhode Island Super Lawyers Rising Stars List.",
  "Attorney McClendon earned her J.D. from the Appalachian School of Law and holds a B.A. in International Affairs from Marquette University. She is admitted to practice in Rhode Island, the U.S. District Court for the District of Rhode Island, and the U.S. Court of Appeals for the D.C. Circuit.",
  "Active in civic and professional organizations, she currently serves as First Vice President of the Kappa Phi Zeta Chapter of Zeta Phi Beta Sorority, Inc., and frequently presents at Law Day programs promoting civics, civility, and collaboration.",
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Firm"
        title="Experienced. Compassionate. Strategically Focused."
        breadcrumb="About"
      />

      <section className="py-24 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-5 gap-14">
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <PhotoPlaceholder
                label="Attorney Photo — Coming Soon"
                caption="Attorney LaTri-c-ea McClendon, Esq."
                ratio="aspect-[3/4]"
              />
            </div>
          </div>
          <div className="lg:col-span-3">
            <p className="eyebrow mb-3">Attorney Biography</p>
            <span className="gold-bar" />
            <h2 className="font-display text-4xl md:text-5xl text-text-primary" style={{ fontWeight: 500 }}>
              LaTri-c-ea McClendon, Esq.
            </h2>
            <div className="mt-8 space-y-5 text-text-primary/85 leading-relaxed">
              {bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="py-20 bg-cream border-y border-border">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              icon: GraduationCap,
              title: "Education",
              items: ["J.D. — Appalachian School of Law", "B.A. — Marquette University (International Affairs)"],
            },
            {
              icon: Gavel,
              title: "Bar Admissions",
              items: ["Rhode Island", "U.S. District Court — District of RI", "U.S. Court of Appeals — D.C. Circuit"],
            },
            {
              icon: Award,
              title: "Certifications",
              items: [
                "Negotiation Essentials Certificate — Harvard Law School Program on Negotiation",
                "21st Century Innovative Leadership Certificate",
              ],
            },
          ].map((c) => (
            <div key={c.title}>
              <c.icon className="text-gold mb-4" size={28} strokeWidth={1.5} />
              <h3 className="font-display text-xl text-text-primary mb-3" style={{ fontWeight: 500 }}>
                {c.title}
              </h3>
              <ul className="space-y-2 text-sm text-text-muted">
                {c.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-24 bg-bg-section text-center">
        <div className="mx-auto max-w-3xl px-6">
          <span className="gold-bar mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl text-text-primary" style={{ fontWeight: 500 }}>
            Guided by Clarity and Tranquility
          </h2>
          <blockquote
            className="mt-10 font-display italic text-2xl md:text-3xl text-gold leading-relaxed"
            style={{ fontWeight: 500 }}
          >
            "Things are not always what they seem — and there is great power in tranquility."
          </blockquote>
          <p className="mt-8 text-text-primary/80 leading-relaxed">
            These two principles, learned at age 18 aboard a submarine, continue to shape every case
            Attorney McClendon handles. She looks beneath the surface, remains steady under pressure,
            and makes thoughtful decisions that drive meaningful outcomes for clients.
          </p>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="py-24 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="eyebrow mb-3">Beyond the Practice</p>
            <span className="gold-bar" />
            <h2 className="font-display text-3xl md:text-5xl text-text-primary" style={{ fontWeight: 500 }}>
              Community Commitment
            </h2>
            <p className="mt-6 text-text-primary/85 leading-relaxed">
              Attorney McClendon is deeply committed to the communities she serves — from domestic
              violence survivors to individuals navigating the justice system.
            </p>
          </div>
          <ul className="space-y-5">
            {[
              "Board Member, Justice Assistance (2024–Present)",
              "First Vice President, Kappa Phi Zeta Chapter, Zeta Phi Beta Sorority, Inc. (2024–Present)",
              "Parliamentarian, Kappa Phi Zeta Chapter (2019–2024)",
              "Frequent presenter at Law Day programs on civics and civility",
            ].map((it) => (
              <li key={it} className="flex gap-4 items-start border-b border-border pb-5">
                <span className="mt-2 w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                <span className="text-text-primary/85">{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
