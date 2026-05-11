import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, FileText, Car, Shield, RefreshCw, ClipboardCheck, ArrowRight } from "lucide-react";
import { PageHero, CtaBanner } from "../components/PageHero";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Legal Services — McClendon Law Office" },
      {
        name: "description",
        content:
          "Family law, estate planning, traffic, personal injury, expungement, and court monitoring services from Attorney LaTri-c-ea McClendon.",
      },
      { property: "og:title", content: "Legal Services — McClendon Law Office" },
      { property: "og:description", content: "Clarity. Compassion. Skilled Advocacy When You Need It Most." },
    ],
  }),
  component: ServicesPage,
});

type ServiceBlock = {
  icon: typeof Users;
  title: string;
  intro: string;
  items: string[];
  closing?: string;
  extra?: { label: string; items: string[] };
  link?: { label: string; to: string };
};

const services: ServiceBlock[] = [
  {
    icon: Users,
    title: "Family Law",
    intro:
      "When individuals seek a family law attorney, it is often during some of the most difficult and emotionally overwhelming moments of their lives. Attorney McClendon approaches these matters with compassion, steadiness, and a commitment to helping clients regain clarity and control.",
    items: [
      "Restraining orders",
      "Child custody and parenting plans",
      "Divorce and separation matters",
      "Support, visitation, and modification issues",
    ],
    closing:
      "Clients can expect a calm, grounded advocate who understands the weight of these decisions and works to protect both their rights and their long-term wellbeing.",
  },
  {
    icon: FileText,
    title: "Estate Planning",
    intro:
      "Thoughtful planning today protects your loved ones tomorrow. Attorney McClendon offers clear, accessible estate planning services designed to give clients confidence and peace of mind.",
    items: ["Wills", "Powers of attorney", "Advance directives", "Simple estate planning consultations"],
    closing: "Her approach ensures clients understand their options and make informed decisions about their future.",
  },
  {
    icon: Car,
    title: "Traffic Infractions",
    intro:
      "Traffic issues can disrupt employment, family responsibilities, and financial stability. Attorney McClendon helps clients resolve these matters efficiently and restore their driving privileges.",
    items: [
      "Driver's license reinstatement",
      "Traffic ticket defense",
      "Resolution of outstanding fines or compliance issues",
    ],
  },
  {
    icon: Shield,
    title: "Personal Injury",
    intro:
      "When injuries occur due to someone else's negligence, Attorney McClendon provides steady, strategic advocacy focused on fair compensation and recovery.",
    items: ["Motor vehicle accidents", "Slip-and-fall injuries", "Premises liability", "Insurance negotiations"],
  },
  {
    icon: RefreshCw,
    title: "Expungement & Sealing of Criminal Records",
    intro:
      "A past mistake should not define your future. Attorney McClendon provides second-chance legal services designed to remove barriers to employment, housing, and stability.",
    items: [
      "Expungement petitions",
      "Record sealing",
      "Driver's license reinstatement related to fines or suspensions",
      "Rights-restoration guidance and legal education",
    ],
    closing: "She has helped hundreds of individuals clear their records and move forward with confidence.",
  },
  {
    icon: ClipboardCheck,
    title: "Court Monitoring & Compliance Oversight",
    intro:
      "Attorney McClendon brings years of experience in federal court-appointed monitoring, offering independent, objective, and implementation-focused oversight for courts, agencies, and institutions.",
    items: [
      "Compliance monitoring for court orders, consent decrees, and settlement agreements",
      "Structured file reviews, interviews, and site visits",
      "Assessment of corrective action plans and policy reforms",
      "Clear written reports and briefings for courts and leadership teams",
    ],
    extra: {
      label: "Also Provides",
      items: [
        "Policy and procedure review",
        "Court and operations assessments",
        "Training and technical assistance for judges, administrators, and staff",
      ],
    },
    link: { label: "Explore Monitoring Support", to: "/monitoring" },
  },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Legal Services Tailored to Your Needs"
        subtitle="Clarity. Compassion. Skilled Advocacy When You Need It Most."
        breadcrumb="Services"
      />

      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-text-primary/85 leading-relaxed text-lg">
            Life's challenges often arrive unexpectedly. Whether you are navigating a family crisis,
            planning for the future, facing a legal barrier, or seeking independent oversight for your
            organization, you deserve an attorney who listens, understands, and guides you with
            confidence and care. Attorney LaTricea McClendon provides thoughtful, strategic legal
            services designed to help individuals, families, and institutions move forward with
            stability and peace of mind.
          </p>
          <span className="gold-divider" />
        </div>
      </section>

      {services.map((s, i) => {
        const bg = i % 2 === 0 ? "bg-warm-white" : "bg-bg-section";
        return (
          <section key={s.title} className={`py-20 ${bg}`}>
            <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2">
                <div className="inline-flex items-center justify-center w-16 h-16 border border-gold/40 bg-cream mb-6">
                  <s.icon className="text-gold" size={28} strokeWidth={1.5} />
                </div>
                <p className="eyebrow mb-3">Service {String(i + 1).padStart(2, "0")}</p>
                <span className="gold-bar" />
                <h2
                  className="font-display text-3xl md:text-4xl text-text-primary"
                  style={{ fontWeight: 500 }}
                >
                  {s.title}
                </h2>
              </div>
              <div className="lg:col-span-3">
                <p className="text-text-primary/85 leading-relaxed">{s.intro}</p>
                <ul className="mt-7 space-y-3">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-3 items-start">
                      <span className="mt-2 w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                      <span className="text-text-primary/85">{it}</span>
                    </li>
                  ))}
                </ul>
                {s.closing && (
                  <p className="mt-6 italic text-text-muted leading-relaxed">{s.closing}</p>
                )}
                {s.extra && (
                  <div className="mt-8">
                    <p className="eyebrow mb-3">{s.extra.label}</p>
                    <ul className="space-y-3">
                      {s.extra.items.map((it) => (
                        <li key={it} className="flex gap-3 items-start">
                          <span className="mt-2 w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                          <span className="text-text-primary/85">{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {s.link && (
                  <Link
                    to={s.link.to}
                    className="mt-8 inline-flex items-center gap-1 text-gold hover:gap-2 transition-all"
                  >
                    {s.link.label} <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBanner
        title="Ready to discuss your legal needs?"
        subtitle="Reach out to schedule a confidential consultation with Attorney McClendon."
      />
    </>
  );
}
