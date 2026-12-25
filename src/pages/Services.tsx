
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Ruler,
  Scissors,
  Shirt,
  Sparkles,
  Crown,
} from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

const services = [
  {
    number: "01",
    title: "Custom Native Wear",
    description:
      "Have a unique Nigerian outfit designed and sewn around your preferred style, fabric and measurements.",
    details: ["Personal style consultation", "Choice of design", "Made-to-measure discussion"],
    image:
      "https://images.pexels.com/photos/37320670/pexels-photo-37320670.jpeg?auto=compress&cs=tinysrgb&w=1000",
    icon: Scissors,
  },
  {
    number: "02",
    title: "Isi Agu & Igbo Traditional Wear",
    description:
      "Traditional Igbo-inspired outfits for cultural celebrations, ceremonies and special occasions.",
    details: ["Isi Agu styles", "Traditional shirts", "Matching native combinations"],
    image:
      "https://twif.com.ng/cdn/shop/files/E3BFFA8B-0CF2-4524-9C30-7CEF84E51BBF.jpg?v=1701356106",
    icon: Crown,
  },
  {
    number: "03",
    title: "Senator Wear & Kaftans",
    description:
      "Smart native outfits with clean lines and refined details for everyday and formal dressing.",
    details: ["Senator two-piece outfits", "Native kaftans", "Embroidery design discussions"],
    image:
      "https://i.etsystatic.com/53917549/r/il/557d87/7079116784/il_fullxfull.7079116784_jly6.jpg",
    icon: Shirt,
  },
  {
    number: "04",
    title: "Agbada & Occasion Wear",
    description:
      "Make a statement at weddings, traditional ceremonies, celebrations and other important events.",
    details: ["Agbada styles", "Traditional occasion outfits", "Matching native caps"],
    image:
      "https://images.pexels.com/photos/37320665/pexels-photo-37320665.jpeg?auto=compress&cs=tinysrgb&w=1000",
    icon: Sparkles,
  },
];

const process = [
  {
    number: "01",
    title: "Tell Us What You Want",
    description:
      "Choose a style from our collections or share a picture of the outfit you want.",
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    description:
      "We discuss your fabric, design, measurements, budget and preferred timeline.",
  },
  {
    number: "03",
    title: "Confirm Your Order",
    description:
      "Review the agreed design, price and arrangements before sewing begins.",
  },
  {
    number: "04",
    title: "Fitting & Collection",
    description:
      "Arrange the fitting and collection or delivery details directly with us.",
  },
];

export default function Services() {
  const enquire = (service: string) => {
    openWhatsApp(
      `Hello DeeBomStiches! I am interested in your ${service} service. I would like to discuss the design, fabric, measurements and price.`
    );
  };

  return (
    <>
      {/* PAGE HERO */}
      <section className="relative overflow-hidden bg-[#35151f] py-28 text-center">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.pexels.com/photos/37320670/pexels-photo-37320670.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="container-width relative z-10">
          <Scissors className="mx-auto mb-6 text-[#d5ad70]" size={38} />

          <p className="text-xs font-bold uppercase tracking-[5px] text-[#d5ad70]">
            Crafted Around Your Style
          </p>

          <h1 className="mt-5 font-display text-5xl font-bold text-white sm:text-7xl">
            Our Services
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            From traditional Nigerian native wear to custom-made outfits,
            let's bring your preferred style to life.
          </p>

          <div className="gold-line mx-auto mt-8" />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#faf7f1] py-16">
        <div className="container-width mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
            Tailoring With Character
          </p>

          <h2 className="mt-5 font-display text-3xl leading-tight text-[#35151f] sm:text-5xl">
            The Outfit You Imagine.
            <br />
            The Style You Deserve.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#806e66] sm:text-base">
            Every customer has a different idea of the perfect outfit.
            Tell us what you have in mind, and we can discuss the design,
            fabric, measurements and tailoring arrangements with you.
          </p>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="section-padding bg-[#f0e8dc]">
        <div className="container-width">
          <div className="mb-12">
            <div className="gold-line mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              What We Can Make
            </p>

            <h2 className="mt-4 font-display text-4xl text-[#35151f] sm:text-5xl">
              Our Tailoring Services
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="overflow-hidden border border-[#e7d9c8] bg-[#faf7f1]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-[340px] w-full object-cover object-top transition duration-700 hover:scale-105"
                      loading="lazy"
                    />

                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center bg-[#35151f] text-[#d5ad70]">
                      <Icon size={23} />
                    </div>

                    <div className="absolute bottom-5 right-5 bg-[#c29a59] px-4 py-2 text-xs font-bold text-[#35151f]">
                      SERVICE {service.number}
                    </div>
                  </div>

                  <div className="p-7 sm:p-9">
                    <h3 className="font-display text-2xl text-[#35151f] sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#806e66]">
                      {service.description}
                    </p>

                    <div className="mt-6 space-y-3">
                      {service.details.map((detail) => (
                        <div
                          key={detail}
                          className="flex items-center gap-3 text-sm text-[#6f5c54]"
                        >
                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-[#b18a52]"
                          />
                          {detail}
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => enquire(service.title)}
                      className="mt-8 inline-flex w-full items-center justify-center gap-3 bg-[#35151f] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#542431]"
                    >
                      Enquire About This Service
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MEASUREMENTS */}
      <section className="section-padding bg-[#faf7f1]">
        <div className="container-width grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="gold-line mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              Fit Matters
            </p>

            <h2 className="mt-4 font-display text-4xl leading-tight text-[#35151f] sm:text-5xl">
              Measurements & Fitting
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#806e66]">
              A good outfit should feel comfortable and complement your
              body. Discuss your measurements and fitting arrangements
              with DeeBomStiches before confirming your order.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Discuss your preferred outfit size and fit.",
                "Arrange how your measurements will be taken.",
                "Confirm fitting and collection arrangements.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-[#b18a52]"
                  />
                  <p className="text-sm leading-7 text-[#6f5c54]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => enquire("Measurements and Fitting")}
              className="mt-9 inline-flex items-center gap-3 bg-[#35151f] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#542431]"
            >
              <Ruler size={18} />
              Discuss Your Measurements
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/37320665/pexels-photo-37320665.jpeg?auto=compress&cs=tinysrgb&w=1100"
              alt="Men's Nigerian native fashion inspiration"
              className="h-[500px] w-full object-cover object-top"
              loading="lazy"
            />

            <div className="absolute -bottom-5 -left-5 hidden border border-[#c29a59] bg-[#faf7f1] p-6 sm:block">
              <p className="font-display text-2xl text-[#35151f]">
                Made for Your Style
              </p>
              <p className="mt-1 text-xs uppercase tracking-[2px] text-[#a17d4c]">
                DeeBomStiches
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ORDER PROCESS */}
      <section className="section-padding bg-[#f0e8dc]">
        <div className="container-width">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="gold-line mx-auto mb-6" />

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              Four Simple Steps
            </p>

            <h2 className="mt-4 font-display text-4xl text-[#35151f] sm:text-5xl">
              How to Place an Order
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#806e66]">
              Getting started is simple. Contact us and let's discuss
              your preferred outfit.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <article
                key={step.number}
                className="border-t-2 border-[#c29a59] bg-[#faf7f1] p-7"
              >
                <p className="font-display text-4xl text-[#c29a59]">
                  {step.number}
                </p>

                <h3 className="mt-5 font-display text-xl text-[#35151f]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#806e66]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#35151f] py-24">
        <div className="container-width text-center">
          <div className="gold-line mx-auto mb-7" />

          <p className="text-xs font-bold uppercase tracking-[4px] text-[#d5ad70]">
            Let's Get Started
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl text-white sm:text-6xl">
            Ready to Make Your Next Outfit?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/65">
            Tell us the style you want, and let's discuss how to make
            it happen.
          </p>

          <button
            onClick={() =>
              openWhatsApp(
                "Hello DeeBomStiches! I am ready to discuss placing a tailoring order. Please guide me through the process."
              )
            }
            className="mt-9 inline-flex items-center gap-3 bg-[#c29a59] px-8 py-4 text-sm font-bold text-[#35151f] transition hover:bg-[#e0bd85]"
          >
            <MessageCircle size={19} />
            Start Your Order on WhatsApp
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </>
  );
}
