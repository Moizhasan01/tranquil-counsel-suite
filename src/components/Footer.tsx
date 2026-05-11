import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-brown-dark text-cream border-t-2 border-gold mt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="font-display text-2xl text-gold" style={{ fontWeight: 600 }}>
            McClendon Law Office
          </div>
          <p className="mt-3 text-sm text-cream/70 italic font-display">
            Clarity. Compassion. Strategic Advocacy.
          </p>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.22em] text-gold mb-4 font-body">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><Link to="/" className="hover:text-gold transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold transition">About</Link></li>
            <li><Link to="/services" className="hover:text-gold transition">Services</Link></li>
            <li><Link to="/monitoring" className="hover:text-gold transition">Monitoring</Link></li>
            <li><Link to="/awards" className="hover:text-gold transition">Awards</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.22em] text-gold mb-4 font-body">
            Practice Areas
          </h4>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>Family Law</li>
            <li>Estate Planning</li>
            <li>Traffic Infractions</li>
            <li>Personal Injury</li>
            <li>Expungement & Sealing</li>
            <li>Court Monitoring</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.22em] text-gold mb-4 font-body">
            Contact Info
          </h4>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>McClendon Law Office</li>
            <li>Rhode Island</li>
            <li className="text-cream/50 italic">Phone — to be added</li>
            <li className="text-cream/50 italic">Email — to be added</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col md:flex-row justify-between gap-2 text-xs text-cream/50">
          <span>© 2025 McClendon Law Office. All rights reserved.</span>
          <span>Attorney Advertising</span>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-8 text-[11px] text-cream/40 italic leading-relaxed">
          The information on this website is for general information purposes only. Nothing on this
          site should be taken as legal advice for any individual case or situation. This information
          is not intended to create, and receipt or viewing does not constitute, an attorney-client
          relationship.
        </div>
      </div>
    </footer>
  );
}
