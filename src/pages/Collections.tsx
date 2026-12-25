
import { useState } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  Crown,
  Shirt,
} from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

const categories = [
  "All Styles",
  "Isi Agu",
  "Senator Wear",
  "Agbada",
  "Kaftan",
  "Occasion Wear",
];

const collections = [
  {
    id: 1,
    title: "Classic Isi Agu",
    category: "Isi Agu",
    description:
      "Traditional Igbo-inspired fashion with distinctive patterns and cultural character.",
    image:
      "https://twif.com.ng/cdn/shop/files/E3BFFA8B-0CF2-4524-9C30-7CEF84E51BBF.jpg?v=1701356106",
  },
  {
    id: 2,
    title: "Royal Senator Wear",
    category: "Senator Wear",
    description:
      "A refined native two-piece look for men who appreciate a clean, elegant appearance.",
    image:
      "https://i.etsystatic.com/53917549/r/il/557d87/7079116784/il_fullxfull.7079116784_jly6.jpg",
  },
  {
    id: 3,
    title: "Elegant Agbada",
    category: "Agbada",
    description:
      "A statement traditional outfit for celebrations and special occasions.",
    image:
      "https://images.pexels.com/photos/37320670/pexels-photo-37320670.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },
  {
    id: 4,
    title: "Modern Native Style",
    category: "Kaftan",
    description:
      "Comfortable native-inspired fashion with a stylish contemporary finish.",
    image:
      "https://images.pexels.com/photos/37320665/pexels-photo-37320665.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },
  {
    id: 5,
    title: "Royal Blue Isi Agu",
    category: "Isi Agu",
    description:
      "A bold interpretation of traditional Igbo fashion with striking blue details.",
    image:
      "https://clipkulture.com/wp-content/uploads/2019/01/rmscr-15486799328gkn4.jpg",
  },
  {
    id: 6,
    title: "Traditional Occasion Style",
    category: "Occasion Wear",
    description:
      "Distinctive traditional inspiration for weddings, ceremonies and memorable events.",
    image:
      "https://i.pinimg.com/736x/78/45/cc/7845ccb8fb708b6dec308c4b409626f5.jpg",
  },
];

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState("All Styles");

  const filteredCollections =
    activeCategory === "All Styles"
      ? collections
      : collections.filter(
          (item) => item.category === activeCategory
        );

  const enquireAboutStyle = (title: string) => {
    openWhatsApp(
      `Hello DeeBomStiches! I saw the ${title} on your website. I am interested in having a similar outfit tailored. Please tell me more about the ordering process.`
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
          <Crown className="mx-auto mb-6 text-[#d5ad70]" size={36} />

          <p className="text-xs font-bold uppercase tracking-[5px] text-[#d5ad70]">
            Nigerian Fashion. Timeless Elegance.
          </p>

          <h1 className="mt-5 font-display text-5xl font-bold text-white sm:text-7xl">
            Our Collections
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            Discover Nigerian native fashion, from traditional Isi Agu
            and senator outfits to elegant agbadas and modern native styles.
          </p>

          <div className="gold-line mx-auto mt-8" />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#faf7f1] py-16">
        <div className="container-width text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e9d9c3] text-[#a17d4c]">
            <Shirt size={25} />
          </div>

          <h2 className="mt-6 font-display text-3xl text-[#35151f] sm:text-4xl">
            Find Your Perfect Native Style
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#806e66]">
            Browse our fashion inspiration, select a style you love
            and contact us to discuss your preferred design, fabric
            and measurements.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTERS AND GALLERY */}
      <section className="section-padding bg-[#f0e8dc]">
        <div className="container-width">
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-3 text-xs font-bold transition sm:text-sm ${
                  activeCategory === category
                    ? "bg-[#35151f] text-white"
                    : "border border-[#35151f]/15 bg-[#faf7f1] text-[#35151f] hover:border-[#c29a59] hover:text-[#a17d4c]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mb-8 flex items-center justify-between">
            <p className="text-sm text-[#806e66]">
              Showing{" "}
              <span className="font-bold text-[#35151f]">
                {filteredCollections.length}
              </span>{" "}
              styles
            </p>

            <p className="text-xs uppercase tracking-[2px] text-[#a17d4c]">
              DeeBomStiches
            </p>
          </div>

          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCollections.map((item) => (
              <article key={item.id} className="group">
                <div className="relative overflow-hidden bg-[#e9d9c3]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[430px] w-full object-cover object-top transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#241017]/60 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

                  <div className="absolute left-5 top-5 bg-[#35151f] px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[#e9d9c3]">
                    {item.category}
                  </div>

                  <button
                    onClick={() => enquireAboutStyle(item.title)}
                    className="absolute bottom-5 left-5 right-5 flex translate-y-3 items-center justify-center gap-2 bg-[#c29a59] px-4 py-4 text-sm font-bold text-[#35151f] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    Enquire About This Style
                    <ArrowUpRight size={17} />
                  </button>
                </div>

                <div className="pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#a17d4c]">
                    {item.category}
                  </p>

                  <h3 className="mt-2 font-display text-2xl text-[#35151f]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#806e66]">
                    {item.description}
                  </p>

                  <button
                    onClick={() => enquireAboutStyle(item.title)}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#35151f] transition hover:text-[#a17d4c]"
                  >
                    <MessageCircle size={16} />
                    Make an Enquiry
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM DESIGN CTA */}
      <section className="bg-[#35151f] py-20">
        <div className="container-width text-center">
          <div className="gold-line mx-auto mb-7" />

          <p className="text-xs font-bold uppercase tracking-[4px] text-[#d5ad70]">
            Your Design. Our Craft.
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl text-white sm:text-5xl">
            Have a Native Design in Mind?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/65">
            You don't have to choose from these examples alone.
            Share your preferred style or inspiration with us and
            let's discuss your custom outfit.
          </p>

          <button
            onClick={() =>
              openWhatsApp(
                "Hello DeeBomStiches! I have my own Nigerian native outfit design in mind. I would like to discuss a custom order."
              )
            }
            className="mt-8 inline-flex items-center gap-3 bg-[#c29a59] px-8 py-4 text-sm font-bold text-[#35151f] transition hover:bg-[#e0bd85]"
          >
            <MessageCircle size={19} />
            Discuss Your Custom Design
            <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </>
  );
}
