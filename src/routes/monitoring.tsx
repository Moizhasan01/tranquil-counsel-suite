import { createFileRoute } from "@tanstack/react-router";
import {
  Eye, FileSearch, MessagesSquare, ClipboardList, LifeBuoy,
  CheckCircle2, BookOpenCheck, GraduationCap, Building2,
} from "lucide-react";
import { PageHero, CtaBanner, SectionHeading } from "../components/PageHero";

export const Route = createFileRoute("/monitoring")({
  head: () => ({
    meta: [
      { title: "Court Monitoring & Compliance Oversight — McClendon Law Office" },
      {
        name: "description",
        content:
          "Independent, objective monitoring of court orders, consent decrees, and reform obligations for courts, agencies, and institutions.",
      },
      { property: "og:title", content: "Court Monitoring & Compliance Oversight" },
      { property: "og:description", content: "Independent. Objective. Implementation-Focused." },
    ],
  }),
  component: MonitoringPage,
});

const steps = [
  { icon: ClipboardList, title: "Structured Plan", text: "Outlines what must be monitored, data to review, stakeholders to interview, and how success is measured." },
  { icon: FileSearch, title: "Document & Data Analysis", text: "Review of case files, data, and records to identify patterns and gaps." },
  { icon: MessagesSquare, title: "Interviews & Observations", text: "Engagement with key stakeholders, staff, and community members." },
  { icon: BookOpenCheck, title: "Findings Report", text: "Identification of compliance, partial compliance, and non-compliance with concrete recommendations." },
  { icon: LifeBuoy, title: "Ongoing Support", text: "Briefings, follow-up review, and technical assistance as needed." },
];

function MonitoringPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialized Practice"
        title="Court Monitoring & Compliance Oversight"
        subtitle="Independent. Objective. Implementation-Focused."
        breadcrumb="Monitoring"
      />

      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-text-primary/85 leading-relaxed text-lg">
            Attorney McClendon offers specialized monitoring services for courts, agencies, and
            institutions navigating the demands of court orders, consent decrees, and reform
            obligations. Her approach is neutral without being passive — she surfaces what matters
            and helps leadership act on it.
          </p>
          <span className="gold-divider" />
        </div>
      </section>

      {/* Independent Monitoring */}
      <section className="py-24 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-brown-dark bg-gold mb-5">
              Signature Service
            </span>
            <span className="gold-bar" />
            <h2 className="font-display text-3xl md:text-5xl text-text-primary" style={{ fontWeight: 500 }}>
              Independent Monitoring
            </h2>
          </div>
          <div className="lg:col-span-3">
            <p className="text-text-primary/85 leading-relaxed">
              Independent monitoring is the core of this practice and the service most often
              requested by courts, agencies, and institutions.
            </p>
            <h3 className="mt-8 font-display text-xl text-text-primary" style={{ fontWeight: 500 }}>
              What We Do
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                "Monitor compliance with court orders, consent decrees, and settlement agreements",
                "Assess implementation of corrective action plans and policy reforms",
                "Conduct structured file reviews, interviews, and site visits",
                "Provide periodic written reports and briefings to courts, boards, and leadership teams",
              ].map((it) => (
                <li key={it} className="flex gap-3 items-start">
                  <span className="mt-2 w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                  <span className="text-text-primary/85">{it}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-text-primary/85 leading-relaxed">
              Monitoring plans include clear metrics, timelines, and communication methods so all
              parties understand what will be reviewed and how findings will be delivered. Attorney
              McClendon maintains strict independence while offering practical guidance to help
              organizations achieve and sustain compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Policy + Training */}
      <section className="py-24 bg-bg-section">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-10">
          <div className="card-warm">
            <FileSearch className="text-gold mb-5" size={32} strokeWidth={1.5} />
            <h3 className="font-display text-2xl text-text-primary mb-3" style={{ fontWeight: 500 }}>
              Policy & Procedure Review
            </h3>
            <p className="text-text-primary/85 leading-relaxed">
              Attorney McClendon reviews and revises policies, procedures, and workflows to ensure
              they align with legal standards and are realistic for staff to implement. This service
              often pairs with monitoring engagements to move from "what needs to change" to "how to
              change it."
            </p>
          </div>
          <div className="card-warm">
            <GraduationCap className="text-gold mb-5" size={32} strokeWidth={1.5} />
            <h3 className="font-display text-2xl text-text-primary mb-3" style={{ fontWeight: 500 }}>
              Training & Technical Assistance
            </h3>
            <p className="text-text-primary/85 leading-relaxed">
              Tailored training for judges, administrators, and staff on:
            </p>
            <ul className="mt-3 space-y-2">
              {[
                "Understanding monitoring findings and obligations",
                "Implementing new policies and practices",
                "Building internal systems to self-monitor after external oversight ends",
              ].map((it) => (
                <li key={it} className="flex gap-3 items-start">
                  <span className="mt-2 w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                  <span className="text-text-primary/85 text-sm">{it}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-text-muted italic text-sm">
              Her training style is clear, practical, and grounded in real-world experience.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="The Process"
            title="What Independent Monitoring Looks Like"
            center
          />
          <div className="mt-16 relative">
            <div className="space-y-10">
              {steps.map((s, i) => (
                <div key={s.title} className="flex gap-6 items-start">
                  <div className="relative flex flex-col items-center flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-brown-dark text-cream flex items-center justify-center font-display text-lg" style={{ fontWeight: 500 }}>
                      {i + 1}
                    </div>
                    {i !== steps.length - 1 && (
                      <div className="w-px flex-1 bg-gold/40 mt-2" style={{ minHeight: "60px" }} />
                    )}
                  </div>
                  <div className="pb-4 flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <s.icon className="text-gold" size={20} strokeWidth={1.5} />
                      <h3 className="font-display text-xl text-text-primary" style={{ fontWeight: 500 }}>
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-text-primary/80 leading-relaxed">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-12 max-w-3xl mx-auto text-center italic text-text-muted leading-relaxed">
            Her role is neutral and objective — but never passive. She asks hard questions, surfaces
            patterns, and helps leadership understand what their data and practices reveal about
            performance.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-24 bg-bg-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading title="Why Clients Choose This Practice" eyebrow="Our Approach" center />
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {[
              { icon: Eye, text: "Deep experience in court and system oversight" },
              { icon: CheckCircle2, text: "A practical, implementation-oriented mindset" },
              { icon: MessagesSquare, text: "Respectful, trauma-informed interactions with staff, families, and impacted communities" },
              { icon: BookOpenCheck, text: "Clear written reports and presentations leadership can immediately use" },
            ].map((f) => (
              <div key={f.text} className="card-warm flex gap-5 items-start">
                <f.icon className="text-gold flex-shrink-0 mt-1" size={26} strokeWidth={1.5} />
                <p className="text-text-primary/85">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS SERVED */}
      <section className="py-24 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="eyebrow mb-3">Who We Serve</p>
            <span className="gold-bar" />
            <h2 className="font-display text-3xl md:text-5xl text-text-primary" style={{ fontWeight: 500 }}>
              Clients & Sectors Served
            </h2>
            <p className="mt-6 text-text-primary/85 leading-relaxed">
              Attorney McClendon serves courts, public agencies, school systems, and mission-driven
              organizations committed to compliance and improvement.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              "Trial courts and court administrative offices",
              "State and municipal agencies (corrections, education, human services)",
              "School districts and charter schools",
              "Universities and nonprofits seeking independent review of high-risk areas",
            ].map((it) => (
              <li key={it} className="flex gap-4 items-start border-b border-border pb-4">
                <Building2 className="text-gold flex-shrink-0 mt-1" size={20} strokeWidth={1.5} />
                <span className="text-text-primary/85">{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title="Interested in monitoring support for your court or agency?"
        subtitle="Reach out to discuss your oversight needs and explore an engagement."
      />
    </>
  );
}
