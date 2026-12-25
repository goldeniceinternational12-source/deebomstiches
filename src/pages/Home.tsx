
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Scissors,
  Ruler,
  Shirt,
  Sparkles,
  MessageCircle,
  Crown,
} from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

const collections = [
  {
    title: "Isi Agu Collection",
    category: "Igbo Traditional Wear",
    description:
      "Distinctive traditional styles inspired by Igbo heritage and elegance.",
    image:
      "https://twif.com.ng/cdn/shop/files/E3BFFA8B-0CF2-4524-9C30-7CEF84E51BBF.jpg?v=1701356106",
  },
  {
    title: "Senator Collection",
    category: "Modern Native Wear",
    description:
      "Sharp, comfortable and beautifully tailored senator outfits.",
    image:
      "https://i.etsystatic.com/53917549/r/il/557d87/7079116784/il_fullxfull.7079116784_jly6.jpg",
  },
  {
    title: "Agbada Collection",
    category: "Traditional Occasion Wear",
    description:
      "Elegant flowing outfits for weddings, celebrations and special events.",
    image:
      "https://images.pexels.com/photos/37320670/pexels-photo-37320670.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },
];

const services = [
  {
    icon: Scissors,
    title: "Custom Tailoring",
    description:
      "Have your preferred design made to suit your measurements and personal style.",
  },
  {
    icon: Ruler,
    title: "Measurement & Fitting",
    description:
      "Get outfits tailored around your measurements for a comfortable fit.",
  },
  {
    icon: Shirt,
    title: "Traditional Outfits",
    description:
      "Explore Isi Agu, senator, agbada and other Nigerian native styles.",
  },
  {
    icon: Sparkles,
    title: "Alterations & Finishing",
    description:
      "Refresh the fit and finishing of your existing outfits.",
  },
];

export default function Home() {
  const startOrder = () => {
    openWhatsApp(
      "Hello DeeBomStiches! I visited your website and would like to place an order for a Nigerian native outfit. Please assist me."
    );
  };

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[700px] items-center overflow-hidden bg-[#241017]">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/37320670/pexels-photo-37320670.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="Nigerian male model wearing traditional agbada"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#241017]/95 via-[#35151f]/80 to-[#35151f]/20" />
        </div>

        <div className="container-width relative z-10 py-28">
          <div className="max-w-2xl text-white">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-12 bg-[#c29a59]" />
              <p className="text-xs font-bold uppercase tracking-[4px] text-[#e9d9c3]">
                Nigerian Fashion. Exceptional Style.
              </p>
            </div>

            <h1 className="font-display text-5xl font-bold leading-[1.15] sm:text-6xl lg:text-7xl">
              Native Wear.
              <br />
              <span className="italic text-[#d5ad70]">
                Made to Impress.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              From elegant Isi Agu to perfectly tailored senator outfits
              and majestic agbadas, DeeBomStiches brings your Nigerian
              fashion ideas to life.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={startOrder}
                className="inline-flex items-center justify-center gap-3 bg-[#c29a59] px-7 py-4 text-sm font-bold text-[#35151f] transition hover:bg-[#e0bd85]"
              >
                Order Your Outfit
                <ArrowUpRight size={19} />
              </button>

              <Link
                to="/collections"
                className="inline-flex items-center justify-center gap-3 border border-white/70 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#c29a59] hover:text-[#e0bd85]"
              >
                Explore Native Styles
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-3 text-xs uppercase tracking-[3px] text-white/65">
              <Crown size={18} className="text-[#d5ad70]" />
              Elegance in Every Stitch
            </div>
          </div>
        </div>
      </section>

      {/* BRAND INTRODUCTION */}
      <section className="section-padding bg-[#faf7f1]">
        <div className="container-width grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/37320665/pexels-photo-37320665.jpeg?auto=compress&cs=tinysrgb&w=1100"
              alt="Nigerian man modelling traditional native fashion"
              className="h-[500px] w-full object-cover object-top"
              loading="lazy"
            />

            <div className="absolute -bottom-6 -right-4 hidden border border-[#c29a59] bg-[#faf7f1] p-6 sm:block">
              <p className="font-display text-3xl italic text-[#35151f]">
                Nigerian Style.
              </p>
              <p className="font-display text-3xl italic text-[#c29a59]">
                Timeless Class.
              </p>
            </div>
          </div>

          <div className="lg:pl-6">
            <div className="gold-line mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              Welcome to DeeBomStiches
            </p>

            <h2 className="mt-5 font-display text-4xl leading-tight text-[#35151f] sm:text-5xl">
              Your Native Wear.
              <br />
              Your <span className="italic text-[#b18a52]">Identity.</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-[#75635e]">
              Nigerian fashion is rich in culture, creativity and
              character. At DeeBomStiches, we celebrate that style
              through carefully considered tailoring and distinctive
              native outfits.
            </p>

            <p className="mt-4 text-base leading-8 text-[#75635e]">
              Whether you want a classic senator outfit, an elegant
              Isi Agu design or an impressive agbada, bring us your
              idea and let's discuss your next outfit.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#c29a59] pb-2 text-sm font-bold text-[#35151f] transition hover:text-[#a17d4c]"
            >
              Discover Our Story
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="section-padding bg-[#f0e8dc]">
        <div className="container-width">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="gold-line mb-6" />
              <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
                Made for the Modern Nigerian Man
              </p>

              <h2 className="mt-4 font-display text-4xl text-[#35151f] sm:text-5xl">
                Explore Our Styles
              </h2>
            </div>

            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#35151f] transition hover:text-[#a17d4c]"
            >
              View All Styles
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {collections.map((item, index) => (
              <article key={item.title} className="group">
                <div className="relative overflow-hidden bg-[#e9d9c3]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[430px] w-full object-cover object-top transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#241017]/75 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 p-7">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#e0bd85]">
                      0{index + 1}
                    </p>

                    <h3 className="font-display text-2xl text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs text-white/75">
                      {item.category}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#806e66]">
                  {item.description}
                </p>

                <button
                  onClick={() =>
                    openWhatsApp(
                      `Hello DeeBomStiches! I am interested in your ${item.title}. Please tell me more about ordering this outfit.`
                    )
                  }
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#35151f] transition hover:text-[#a17d4c]"
                >
                  Enquire About This Style
                  <ArrowUpRight size={17} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding bg-[#faf7f1]">
        <div className="container-width">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="gold-line mx-auto mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              What We Offer
            </p>

            <h2 className="mt-4 font-display text-4xl text-[#35151f] sm:text-5xl">
              Tailoring Services
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#75635e]">
              From choosing your preferred style to discussing your
              measurements, let's work towards the outfit you have in mind.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="border border-[#e7d9c8] bg-white/60 p-8 transition duration-300 hover:-translate-y-2 hover:border-[#c29a59] hover:shadow-lg"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#35151f] text-[#d5ad70]">
                    <Icon size={25} />
                  </div>

                  <h3 className="font-display text-xl text-[#35151f]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#806e66]">
                    {service.description}
                  </p>

                  <Link
                    to="/services"
                    className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#a17d4c]"
                  >
                    Learn More
                    <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="bg-[#f0e8dc] py-20">
        <div className="container-width">
          <div className="mx-auto max-w-2xl text-center">
            <div className="gold-line mx-auto mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              Simple Ordering
            </p>

            <h2 className="mt-4 font-display text-4xl text-[#35151f] sm:text-5xl">
              Let's Make Your Outfit
            </h2>
          </div>

          <div className="mt-12 grid gap-8 text-center md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Choose Your Style",
                description: "Browse our designs or share your own inspiration.",
              },
              {
                number: "02",
                title: "Discuss Your Order",
                description: "Contact us on WhatsApp to discuss your requirements.",
              },
              {
                number: "03",
                title: "Arrange Your Fitting",
                description: "Discuss measurements, fabric, price and delivery arrangements.",
              },
            ].map((step) => (
              <div key={step.number} className="px-5">
                <p className="font-display text-5xl text-[#c29a59]">
                  {step.number}
                </p>
                <h3 className="mt-4 font-display text-2xl text-[#35151f]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#806e66]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#35151f] py-24">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-[#c29a59]/20" />
        <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-[#c29a59]/20" />

        <div className="container-width relative z-10 text-center">
          <div className="gold-line mx-auto mb-7" />

          <p className="text-xs font-bold uppercase tracking-[4px] text-[#d5ad70]">
            Your Next Outfit Starts Here
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-tight text-white sm:text-6xl">
            Look Sharp. Dress Proud. Own Your Style.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
            Have a native design in mind? Contact DeeBomStiches
            and let's discuss creating your next outfit.
          </p>

          <button
            onClick={startOrder}
            className="mt-9 inline-flex items-center gap-3 bg-[#c29a59] px-8 py-4 text-sm font-bold text-[#35151f] transition hover:bg-[#e0bd85]"
          >
            <MessageCircle size={19} />
            Order on WhatsApp
            <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </>
  );
}
