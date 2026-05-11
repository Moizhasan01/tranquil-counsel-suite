import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — McClendon Law Office" },
      {
        name: "description",
        content:
          "Contact McClendon Law Office to schedule a confidential consultation with Attorney LaTri-c-ea McClendon, Esq.",
      },
      { property: "og:title", content: "Contact McClendon Law Office" },
      { property: "og:description", content: "Ready to take the next step? We're here to listen." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact McClendon Law Office"
        subtitle="Ready to take the next step? We're here to listen."
        breadcrumb="Contact"
      />

      <section className="py-20 bg-warm-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-5 gap-10 items-start">
          {/* LEFT INFO PANEL */}
          <aside className="lg:col-span-2 texture-brown text-cream p-10">
            <p className="eyebrow mb-3 text-gold">Office Information</p>
            <h2 className="font-display text-3xl text-cream" style={{ fontWeight: 500 }}>
              Get in Touch
            </h2>

            <div className="mt-10 space-y-7">
              {[
                { icon: MapPin, label: "Office Address", value: "Address — Coming Soon" },
                { icon: Phone, label: "Phone", value: "Phone Number — Coming Soon" },
                { icon: Mail, label: "Email", value: "Email — Coming Soon" },
                { icon: Clock, label: "Office Hours", value: "Hours — Coming Soon" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <item.icon className="text-gold flex-shrink-0 mt-1" size={20} strokeWidth={1.5} />
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-gold/80 mb-1">{item.label}</p>
                    <p className="text-cream/80 italic">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-10 text-sm text-cream/60 italic border-l-2 border-gold pl-4">
              Details will be updated shortly. In the meantime, please use the contact form.
            </p>

            <div className="my-8 h-px w-full bg-gold/40" />

            <p className="text-sm text-cream/75 leading-relaxed">
              Attorney McClendon is admitted to practice in Rhode Island, the U.S. District Court for
              the District of Rhode Island, and the U.S. Court of Appeals for the D.C. Circuit.
            </p>
          </aside>

          {/* RIGHT FORM */}
          <div className="lg:col-span-3 bg-cream border border-border p-8 md:p-10">
            <p className="eyebrow mb-3">Consultation Request</p>
            <h2 className="font-display text-3xl text-text-primary" style={{ fontWeight: 500 }}>
              Schedule a Consultation
            </h2>

            {submitted ? (
              <div className="mt-10 p-8 border border-gold/50 bg-warm-white text-center">
                <h3 className="font-display text-2xl text-brown-dark" style={{ fontWeight: 500 }}>
                  Thank you for reaching out.
                </h3>
                <p className="mt-3 text-text-muted">
                  Your message has been received. Attorney McClendon's office will be in touch shortly.
                </p>
              </div>
            ) : (
              <form
                className="mt-8 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <Field label="Full Name" required>
                  <input required type="text" className={inputCls} />
                </Field>
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Email Address" required>
                    <input required type="email" className={inputCls} />
                  </Field>
                  <Field label="Phone Number">
                    <input type="tel" className={inputCls} />
                  </Field>
                </div>
                <Field label="Service Interested In">
                  <select className={inputCls} defaultValue="">
                    <option value="" disabled>Select a service…</option>
                    <option>Family Law</option>
                    <option>Estate Planning</option>
                    <option>Traffic Infractions</option>
                    <option>Personal Injury</option>
                    <option>Expungement & Record Sealing</option>
                    <option>Court Monitoring</option>
                    <option>Other</option>
                  </select>
                </Field>
                <Field label="How did you hear about us?">
                  <input type="text" className={inputCls} />
                </Field>
                <Field label="Message / Describe your situation" required>
                  <textarea required rows={5} className={inputCls} />
                </Field>

                <button type="submit" className="btn-gold w-full md:w-auto">Send Message</button>

                <p className="text-xs italic text-text-muted leading-relaxed pt-3">
                  Submitting this form does not create an attorney-client relationship. Please do not
                  include confidential information in your message.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 bg-cream border-t border-border">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs text-text-muted leading-relaxed">
            <strong className="text-brown-dark">Attorney Advertising.</strong> The information on this
            website is for general information purposes only. Nothing on this site should be taken as
            legal advice for any individual case or situation. This information is not intended to
            create, and receipt or viewing does not constitute, an attorney-client relationship.
          </p>
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full bg-warm-white border border-border px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition rounded-none";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.18em] text-text-muted mb-2">
        {label} {required && <span className="text-gold">*</span>}
      </span>
      {children}
    </label>
  );
}
