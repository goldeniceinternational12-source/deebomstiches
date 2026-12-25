
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import Collections from "./pages/Collections";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";

function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-5 text-center">
      <div>
        <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#c29a59]">
          DeeBomStiches
        </p>

        <h1 className="font-display text-5xl font-bold text-[#35151f]">
          404
        </h1>

        <h2 className="mt-3 font-display text-2xl text-[#35151f]">
          Page Not Found
        </h2>

        <p className="mt-4 text-sm text-[#8c776d]">
          Sorry, the page you are looking for does not exist.
        </p>

        <a
          href="/"
          className="mt-7 inline-block bg-[#35151f] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#542431]"
        >
          Return Home
        </a>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/collections" element={<Collections />} />

          <Route path="/services" element={<Services />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <WhatsAppButton />
    </>
  );
}
