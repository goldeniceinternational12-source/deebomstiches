import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#35151f] text-[#faf7f1]">
      <div className="container-width grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <h2 className="font-display text-3xl font-bold">
            DeeBom<span className="text-[#c29a59]">Stiches</span>
          </h2>

          <p className="mt-3 text-xs font-semibold uppercase tracking-[3px] text-[#c29a59]">
            Elegance in every stitch
          </p>

          <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
            We believe every outfit should express your personality,
            confidence and individual style. Let us help bring your fashion
            ideas to life.
          </p>

          <button
            onClick={() =>
              openWhatsApp(
                "Hello DeeBomStiches! I would love to discuss a custom outfit."
              )
            }
            className="mt-7 inline-flex items-center gap-2 border border-[#c29a59] px-5 py-3 text-sm font-semibold text-[#c29a59] transition hover:bg-[#c29a59] hover:text-[#35151f]"
          >
            Let's Create Something
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div>
          <h3 className="mb-6 font-display text-xl">Explore</h3>

          <div className="flex flex-col gap-4 text-sm text-white/65">
            <Link className="transition hover:text-[#c29a59]" to="/">
              Home
            </Link>
            <Link className="transition hover:text-[#c29a59]" to="/collections">
              Our Collections
            </Link>
            <Link className="transition hover:text-[#c29a59]" to="/services">
              Our Services
            </Link>
            <Link className="transition hover:text-[#c29a59]" to="/about">
              About Us
            </Link>
            <Link className="transition hover:text-[#c29a59]" to="/contact">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-6 font-display text-xl">Get In Touch</h3>

          <div className="flex flex-col gap-5 text-sm text-white/65">
            <button
              onClick={() =>
                openWhatsApp("Hello DeeBomStiches! I have an enquiry.")
              }
              className="flex items-center gap-3 text-left transition hover:text-[#c29a59]"
            >
              <MessageCircle size={18} className="text-[#c29a59]" />
              WhatsApp Us
            </button>

            <a
              href="tel:+2347048859154"
              className="flex items-center gap-3 transition hover:text-[#c29a59]"
            >
              <Phone size={18} className="text-[#c29a59]" />
              0704 885 9154
            </a>

            <a
              href="mailto:hello@deebomstiches.com"
              className="flex items-center gap-3 transition hover:text-[#c29a59]"
            >
              <Mail size={18} className="text-[#c29a59]" />
              Send an Email
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-width flex flex-col justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {year} DeeBomStiches. All rights reserved.</p>
          <p>Wear Your Confidence. Own Your Style.</p>
        </div>
      </div>
    </footer>
  );
}