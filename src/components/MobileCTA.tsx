import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Calendar } from "lucide-react";

export function MobileCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <Link
      to="/contact"
      className={`lg:hidden fixed bottom-5 right-5 z-40 btn-gold shadow-lg transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <Calendar size={16} />
      Consultation
    </Link>
  );
}
