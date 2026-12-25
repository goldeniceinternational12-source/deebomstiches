import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

const navigation = [
  { name: "Home", path: "/" },
  { name: "Collections", path: "/collections" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleWhatsApp = () => {
    openWhatsApp(
      "Hello DeeBomStiches! I would like to make an enquiry about your tailoring services."
    );
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#35151f]/10 bg-[#faf7f1]/95 backdrop-blur-md">
      <div className="container-width flex h-20 items-center justify-between">
        <Link
          to="/"
          className="flex flex-col"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-display text-2xl font-bold tracking-wide text-[#35151f]">
            DeeBom<span className="text-[#c29a59]">Stiches</span>
          </span>

          <span className="text-[9px] font-semibold uppercase tracking-[3px] text-[#8c776d]">
            Elegance in every stitch
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#c29a59]"
                    : "text-[#35151f] hover:text-[#c29a59]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button
            onClick={handleWhatsApp}
            className="flex items-center gap-2 bg-[#35151f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#542431]"
          >
            <MessageCircle size={17} />
            Make an Enquiry
            <ArrowUpRight size={16} />
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#35151f] lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#35151f]/10 bg-[#faf7f1] px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-base font-semibold ${
                    isActive ? "text-[#c29a59]" : "text-[#35151f]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <button
              onClick={handleWhatsApp}
              className="mt-2 flex items-center justify-center gap-2 bg-[#35151f] px-5 py-4 font-semibold text-white"
            >
              <MessageCircle size={18} />
              Make an Enquiry
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}