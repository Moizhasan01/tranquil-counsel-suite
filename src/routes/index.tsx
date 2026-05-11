import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users, FileText, Car, Shield, RefreshCw, ClipboardCheck,
  Award, Scale, Star, ArrowRight,
} from "lucide-react";
import { PhotoPlaceholder } from "../components/PhotoPlaceholder";
import { SectionHeading, CtaBanner } from "../components/PageHero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "McClendon Law Office — Rhode Island Attorney" },
      {
        name: "description",
        content:
          "Attorney LaTri-c-ea McClendon, Esq. — nearly 11 years of legal experience in family law, estate planning, personal injury, and federal court monitoring.",
      },
    ],
  }),
  component: HomePage,
});

const practiceAreas = [
  { icon: Users, name: "Family Law", desc: "Compassionate representation for custody, divorce, and restraining orders." },
  { icon: FileText, name: "Estate Planning", desc: "Wills, powers of attorney, and advance directives to protect your future." },
  { icon: Car, name: "Traffic Infractions", desc: "License reinstatement, ticket defense, and compliance resolution." },
  { icon: Shield, name: "Personal Injury", desc: "Strategic advocacy for accidents, slip-and-falls, and premises liability." },
  { icon: RefreshCw, name: "Expungement & Record Sealing", desc: "Remove legal barriers and reclaim your opportunities." },
  { icon: ClipboardCheck, name: "Court Monitoring", desc: "Independent oversight for courts, agencies, and institutions." },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="texture-brown text-cream relative">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid lg:grid-cols-5 gap-12 items-center min-h-[calc(100vh-80px)]">
          <div className="lg:col-span-3 fade-in">
            <p className="eyebrow mb-5">Rhode Island Attorney</p>
            <h1
              className="font-display text-5xl md:text-7xl text-cream leading-[1.05]"
              style={{ fontWeight: 600, letterSpacing: "0.005em" }}
            >
              Clarity. <span className="italic text-gold-light">Compassion.</span><br />
              Strategic Advocacy.
            </h1>
            <p className="mt-7 max-w-xl text-lg text-cream/75 leading-relaxed">
              Attorney LaTri-c-ea McClendon brings nearly 11 years of legal experience, federal
              court monitoring expertise, and a compassionate approach to every client she serves.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-gold">Schedule a Consultation</Link>
              <Link to="/services" className="btn-outline">Explore Our Services</Link>
            </div>
          </div>
          <div className="lg:col-span-2 fade-in">
            <PhotoPlaceholder
              label="Attorney Photo — Coming Soon"
              caption="Attorney LaTri-c-ea McClendon, Esq."
            />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-cream border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-8 grid md:grid-cols-3 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gold/30">
          {[
            { icon: Award, text: "Nearly 11 Years of Legal Experience" },
            { icon: Star, text: "Top 100 Black Lawyers in Rhode Island — 2025" },
            { icon: Scale, text: "Best Lawyers: Ones to Watch® — 2022–2025" },
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-3 justify-center px-6 py-2 text-center md:text-left">
              <t.icon className="text-gold flex-shrink-0" size={22} />
              <span className="text-sm text-text-primary">{t.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="py-24 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Practice Areas"
            title="How We Can Help"
            subtitle="Thoughtful legal guidance across the matters that shape your life."
            center
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceAreas.map((p) => (
              <div key={p.name} className="card-warm group">
                <p.icon className="text-gold mb-5" size={32} strokeWidth={1.5} />
                <h3 className="font-display text-2xl text-text-primary mb-3" style={{ fontWeight: 500 }}>
                  {p.name}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed mb-5">{p.desc}</p>
                <Link
                  to="/services"
                  className="text-sm text-gold inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services" className="btn-outline-gold">
              View All Services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ATTORNEY BIO TEASER */}
      <section className="py-24 bg-bg-section">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
          <PhotoPlaceholder label="Attorney Photo" caption="Attorney LaTri-c-ea McClendon, Esq." />
          <div>
            <p className="eyebrow mb-3">Meet the Attorney</p>
            <span className="gold-bar" />
            <h2 className="font-display text-4xl md:text-5xl text-text-primary" style={{ fontWeight: 500 }}>
              LaTri-c-ea McClendon, Esq.
            </h2>
            <div className="mt-6 space-y-5 text-text-primary/85 leading-relaxed">
              <p>
                Attorney McClendon is a seasoned legal professional with nearly 11 years of experience
                in alternative dispute resolution, strategic legal consulting, family law, and court
                monitoring.
              </p>
              <p>
                For seven years, she served in a federal court-appointed monitoring role, evaluating
                compliance with court orders governing mental health care across more than 30
                correctional facilities in California.
              </p>
              <p>
                Her approach is shaped by an early life insight — that things are not always what they
                seem, and there is great power in tranquility. These principles guide her steady,
                analytical, and compassionate approach to every matter.
              </p>
            </div>
            <Link
              to="/about"
              className="mt-7 text-gold inline-flex items-center gap-1 hover:gap-2 transition-all"
            >
              Read Full Biography <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <div className="gold-divider" />
      </section>

      {/* AWARDS HIGHLIGHT */}
      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="eyebrow mb-3">Recognized for Excellence</p>
          <span className="gold-bar mx-auto" />
          <h2 className="font-display text-3xl md:text-4xl text-text-primary" style={{ fontWeight: 500 }}>
            Honors & Distinctions
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "Top 100 Black Lawyers in Rhode Island", year: "2025" },
              { icon: Scale, title: "Best Lawyers: Ones to Watch® — Alternative Dispute Resolution", year: "2022 – 2025" },
              { icon: Star, title: "Rhode Island Super Lawyers — Rising Stars", year: "2022 – 2024" },
            ].map((a) => (
              <div key={a.title} className="border-2 border-gold/50 bg-warm-white p-8 text-left">
                <a.icon className="text-gold mb-4" size={28} strokeWidth={1.5} />
                <h3 className="font-display text-xl text-text-primary leading-snug" style={{ fontWeight: 500 }}>
                  {a.title}
                </h3>
                <p className="mt-3 text-sm text-gold font-medium tracking-wide">{a.year}</p>
              </div>
            ))}
          </div>
          <Link to="/awards" className="mt-10 inline-flex items-center gap-1 text-gold hover:gap-2 transition-all">
            View All Awards <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
