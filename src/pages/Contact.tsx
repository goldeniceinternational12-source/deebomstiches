
import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Senator Wear");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const whatsappMessage = `
Hello DeeBomStiches!

I would like to make a tailoring enquiry.

Name: ${name}
Phone: ${phone}
Outfit Required: ${service}

My Requirements:
${message}

Please get back to me with information about pricing and the next steps.

Thank you.
    `.trim();

    openWhatsApp(whatsappMessage);
  }

  return (
    <>
      <section className="bg-[#35151f] px-5 py-28 text-center">
        <MessageCircle
          size={38}
          className="mx-auto mb-6 text-[#d5ad70]"
        />

        <p className="text-xs font-bold uppercase tracking-[5px] text-[#d5ad70]">
          We Would Love to Hear From You
        </p>

        <h1 className="mt-5 font-display text-5xl font-bold text-white sm:text-7xl">
          Contact Us
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/75">
          Have a design in mind? Get in touch with DeeBomStiches.
        </p>

        <div className="mx-auto mt-8 h-[2px] w-14 bg-[#c29a59]" />
      </section>

      <section className="section-padding bg-[#faf7f1]">
        <div className="container-width grid items-start gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              Get In Touch
            </p>

            <h2 className="mt-4 font-display text-4xl text-[#35151f]">
              Let's Talk Fashion.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#806e66]">
              Contact us to discuss your preferred outfit, fabric,
              measurements and tailoring requirements.
            </p>

            <div className="mt-10 space-y-8">
              <a
                href="https://wa.me/2347048859154"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center bg-[#35151f] text-[#d5ad70]">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h3 className="font-display text-xl text-[#35151f]">
                    WhatsApp
                  </h3>
                  <p className="text-sm text-[#806e66]">
                    0704 885 9154
                  </p>
                </div>
              </a>

              <a
                href="tel:+2347048859154"
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center bg-[#35151f] text-[#d5ad70]">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="font-display text-xl text-[#35151f]">
                    Phone
                  </h3>
                  <p className="text-sm text-[#806e66]">
                    +234 704 885 9154
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-[#35151f] text-[#d5ad70]">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="font-display text-xl text-[#35151f]">
                    Location
                  </h3>
                  <p className="text-sm text-[#806e66]">
                    Contact us for location and fitting arrangements.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-[#35151f] text-[#d5ad70]">
                  <Clock size={22} />
                </div>
                <div>
                  <h3 className="font-display text-xl text-[#35151f]">
                    Enquiries
                  </h3>
                  <p className="text-sm text-[#806e66]">
                    Reach us through WhatsApp to discuss your order.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-[#e7d9c8] bg-white p-7 shadow-sm sm:p-10 lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[4px] text-[#a17d4c]">
              Custom Order Enquiry
            </p>

            <h2 className="mt-3 font-display text-3xl text-[#35151f]">
              Tell Us What You Need
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#806e66]">
              Complete the form to prepare your WhatsApp enquiry.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label htmlFor="customer-name" className="mb-2 block text-sm font-semibold text-[#35151f]">
                  Your Full Name
                </label>
                <input
                  id="customer-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-[#e7d9c8] bg-[#faf7f1] px-4 py-4 text-sm outline-none focus:border-[#c29a59]"
                />
              </div>

              <div>
                <label htmlFor="customer-phone" className="mb-2 block text-sm font-semibold text-[#35151f]">
                  Phone Number
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Enter your phone number"
                  required
                  className="w-full border border-[#e7d9c8] bg-[#faf7f1] px-4 py-4 text-sm outline-none focus:border-[#c29a59]"
                />
              </div>

              <div>
                <label htmlFor="customer-service" className="mb-2 block text-sm font-semibold text-[#35151f]">
                  Outfit Required
                </label>
                <select
                  id="customer-service"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  className="w-full border border-[#e7d9c8] bg-[#faf7f1] px-4 py-4 text-sm outline-none focus:border-[#c29a59]"
                >
                  <option>Senator Wear</option>
                  <option>Isi Agu</option>
                  <option>Agbada</option>
                  <option>Kaftan</option>
                  <option>Traditional Occasion Wear</option>
                  <option>Custom Native Outfit</option>
                  <option>Clothing Alterations</option>
                  <option>Other Enquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="customer-message" className="mb-2 block text-sm font-semibold text-[#35151f]">
                  Your Requirements
                </label>
                <textarea
                  id="customer-message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Describe your preferred design, fabric, colour or other requirements..."
                  required
                  rows={5}
                  className="w-full border border-[#e7d9c8] bg-[#faf7f1] px-4 py-4 text-sm outline-none focus:border-[#c29a59]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-[#35151f] px-6 py-5 text-sm font-bold text-white transition hover:bg-[#542431]"
              >
                <Send size={18} />
                Submit Enquiry on WhatsApp
                <ArrowUpRight size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-[#8c776d]">
                WhatsApp will open with your enquiry. You must send
                the message yourself.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-[#f0e8dc] py-16 text-center">
        <h2 className="font-display text-3xl text-[#35151f]">
          Have a Design Picture?
        </h2>

        <p className="mt-4 text-sm text-[#806e66]">
          Contact us and share your outfit inspiration on WhatsApp.
        </p>

        <button
          onClick={() =>
            openWhatsApp(
              "Hello DeeBomStiches! I have a design picture I would like to share for a custom tailoring order."
            )
          }
          className="mt-7 inline-flex items-center gap-3 bg-[#c29a59] px-8 py-4 text-sm font-bold text-[#35151f]"
        >
          <MessageCircle size={19} />
          Discuss Your Design
        </button>
      </section>
    </>
  );
}
