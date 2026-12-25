
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Crown,
  Heart,
  Scissors,
  Shirt,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

const values = [
  {
    icon: Sparkles,
    title: "Style & Creativity",
    description:
      "We appreciate individual style and the creativity that goes into every outfit.",
  },
  {
    icon: Scissors,
    title: "Attention to Detail",
    description:
      "Good tailoring is about the details, from the design to the finishing.",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description:
      "We want every customer to feel confident discussing and choosing their preferred style.",
  },
  {
    icon: Crown,
    title: "Cultural Elegance",
    description:
      "We celebrate the beauty of Nigerian traditional fashion and personal expression.",
  },
];

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#35151f] py-28 text-center">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.pexels.com/photos/37320670/pexels-photo-37320670.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="container-width relative z-10">
          <Crown size={38} className="mx-auto mb-6 text-[#d5ad70]" />

          <p className="text-xs font-bold uppercase tracking-[5px] text-[#d5ad70]">
            The Story Behind the Style
          </p>

          <h1 className="mt-5 font-display text-5xl font-bold text-white sm:text-7xl">
            About DeeBomStiches
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            Celebrating Nigerian fashion through personal style,
            creative designs and the art of tailoring.
          </p>

          <div className="gold-line mx-auto mt-8" />
        </div>
      </section>

      {/* OUR STORY */}
      <section className="section-padding bg-[#faf7f1]">
        <div className="container-width grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/37320665/pexels-photo-37320665.jpeg?auto=compress&cs=tinysrgb&w=1100"
              alt="African men's traditional fashion inspiration"
              className="h-[520px] w-full object-cover object-top"
            />

            <div className="absolute -bottom-5 -right-5 hidden border border-[#c29a59] bg-[#faf7f1] p-7 sm:block">
              <p className="font-display text-3xl italic text-[#35151f]">
                Elegance
              </p>
              <p className="font-display text-3xl italic text-[#c29a59]">
                In Every Stitch
              </p>
            </div>
          </div>

          <div>
            <div className="gold-line mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              Who We Are
            </p>

            <h2 className="mt-5 font-display text-4xl leading-tight text-[#35151f] sm:text-5xl">
              Fashion Is More Than Clothing.
              <span className="italic text-[#b18a52]"> It's Identity.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#75635e] sm:text-base">
              DeeBomStiches is a Nigerian tailoring brand focused on
              helping customers express their personal style through
              thoughtfully selected designs and custom clothing.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#75635e] sm:text-base">
              We appreciate the richness of Nigerian fashion, from
              traditional Isi Agu and senator outfits to elegant
              agbadas, kaftans and contemporary native wear.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#75635e] sm:text-base">
              Our approach is simple: listen to what you want, discuss
              the details and work towards creating an outfit that
              reflects your taste and occasion.
            </p>

            <button
              onClick={() =>
                openWhatsApp(
                  "Hello DeeBomStiches! I would like to know more about your tailoring services."
                )
              }
              className="mt-8 inline-flex items-center gap-3 bg-[#35151f] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#542431]"
            >
              Talk to Us
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="bg-[#35151f] py-24">
        <div className="container-width text-center">
          <div className="gold-line mx-auto mb-7" />

          <p className="text-xs font-bold uppercase tracking-[4px] text-[#d5ad70]">
            Our Philosophy
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-tight text-white sm:text-6xl">
            Wear Your Confidence.
            <br />
            <span className="italic text-[#d5ad70]">
              Own Your Style.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
            We believe that what you wear should make you feel
            comfortable, confident and proud of your appearance.
            Every design is an opportunity to express yourself.
          </p>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="section-padding bg-[#f0e8dc]">
        <div className="container-width">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="gold-line mx-auto mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              What Matters to Us
            </p>

            <h2 className="mt-4 font-display text-4xl text-[#35151f] sm:text-5xl">
              Our Values
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#806e66]">
              The principles behind the DeeBomStiches fashion experience.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="border border-[#e7d9c8] bg-[#faf7f1] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#35151f] text-[#d5ad70]">
                    <Icon size={25} />
                  </div>

                  <h3 className="font-display text-xl text-[#35151f]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#806e66]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FASHION CATEGORIES */}
      <section className="section-padding bg-[#faf7f1]">
        <div className="container-width grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="gold-line mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              Our Fashion Inspiration
            </p>

            <h2 className="mt-4 font-display text-4xl text-[#35151f] sm:text-5xl">
              Celebrating Nigerian Style
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#806e66]">
              Nigerian fashion brings together culture, elegance and
              modern creativity. We want our customers to have the
              freedom to explore styles that represent their identity.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Traditional Isi Agu and native wear",
                "Senator outfits and modern kaftans",
                "Agbada and special occasion fashion",
                "Custom clothing and personal designs",
              ].map((style) => (
                <div key={style} className="flex items-center gap-3">
                  <Shirt size={18} className="text-[#b18a52]" />
                  <span className="text-sm text-[#6f5c54]">{style}</span>
                </div>
              ))}
            </div>

            <Link
              to="/collections"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#c29a59] pb-2 text-sm font-bold text-[#35151f] hover:text-[#a17d4c]"
            >
              Explore Our Collections
              <ArrowRight size={18} />
            </Link>
          </div>

          <div>
            <img
              src="https://images.pexels.com/photos/37320670/pexels-photo-37320670.jpeg?auto=compress&cs=tinysrgb&w=1100"
              alt="Traditional Nigerian men's fashion"
              className="h-[500px] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#35151f] py-20">
        <div className="container-width text-center">
          <p className="text-xs font-bold uppercase tracking-[4px] text-[#d5ad70]">
            Let's Create Your Style
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl text-white sm:text-5xl">
            Your Next Outfit Begins With a Conversation.
          </h2>

          <button
            onClick={() =>
              openWhatsApp(
                "Hello DeeBomStiches! I visited your About page and would like to discuss a custom outfit."
              )
            }
            className="mt-9 inline-flex items-center gap-3 bg-[#c29a59] px-8 py-4 text-sm font-bold text-[#35151f] transition hover:bg-[#e0bd85]"
          >
            <MessageCircle size={19} />
            Contact DeeBomStiches
            <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </>
  );
}
