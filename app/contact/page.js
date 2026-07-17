import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export const metadata = {
  title: "Contact Dr. V. Mohan Das | GIHPD",
  description:
    "Get in touch with Dr. V. Mohan Das (GIHPD) for keynote speaking, research collaborations, media inquiries, or general questions about the Global Institute of Human Potential Development.",
  keywords: ["GIHPD contact", "Dr. V. Mohan Das contact", "keynote speaker Kerala", "Global Institute of Human Potential Development"],
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-8">
        {/* ─── Header Section ─── */}
        <header className="pt-24 pb-16 text-center max-w-3xl mx-auto">
          <span
            className="text-secondary text-sm font-semibold tracking-[0.2em] uppercase block mb-4"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Engagement &amp; Inquiry
          </span>
          <h1
            className="text-[48px] font-medium leading-[1.2] text-on-surface mb-6"
            style={{ fontFamily: "var(--font-newsreader-serif)" }}
          >
            Contact &amp; Collaboration
          </h1>
          <p
            className="text-xl text-on-surface-variant leading-relaxed"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Whether you&apos;re looking for a keynote speaker, exploring a joint
            venture, or seeking scholarly insight, I welcome thoughtful dialogue
            that pushes boundaries.
          </p>
          <div className="w-12 h-[1px] bg-secondary-fixed-dim mx-auto mt-12"></div>
        </header>

        {/* ─── Main Grid ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-[120px]">
          {/* Contact Info Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Access Card */}
            <div className="bg-surface-container-lowest p-8 border border-outline-variant/30 shadow-sm">
              <h3
                className="text-[32px] font-medium leading-[1.3] mb-8"
                style={{ fontFamily: "var(--font-newsreader-serif)" }}
              >
                Direct Access
              </h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary">
                    mail
                  </span>
                  <div>
                    <p
                      className="text-sm font-semibold text-on-surface-variant mb-1"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      EMAIL INQUIRIES
                    </p>
                    <a
                      href="mailto:globalinstitute984@gmail.com"
                      className="text-xl hover:text-secondary transition-colors"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      globalinstitute984@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary">
                    call
                  </span>
                  <div>
                    <p
                      className="text-sm font-semibold text-on-surface-variant mb-1"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      OFFICE PHONE
                    </p>
                    <a
                      href="tel:+919847335788"
                      className="text-xl hover:text-secondary transition-colors"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      +91 9847335788
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary">
                    location_on
                  </span>
                  <div>
                    <p
                      className="text-sm font-semibold text-on-surface-variant mb-1"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      RESEARCH BASE
                    </p>
                    <p
                      className="text-xl"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      Parinamam Road, Kaloor, Kochi 682017
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary">
                    language
                  </span>
                  <div>
                    <p
                      className="text-sm font-semibold text-on-surface-variant mb-1"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      WEBSITE
                    </p>
                    <a
                      href="https://www.gihpd.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl hover:text-secondary transition-colors"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      www.gihpd.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Digital Footprint Card */}
            <div className="bg-primary-container text-on-primary-container p-8 shadow-sm">
              <p
                className="text-sm font-semibold text-on-primary-container/60 mb-4 tracking-widest"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                DIGITAL FOOTPRINT
              </p>
              <div className="flex flex-wrap gap-6">
                {[
                  { icon: "brand_awareness", label: "LinkedIn" },
                  { icon: "history_edu", label: "Medium" },
                  { icon: "public", label: "Twitter / X" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    className="flex items-center gap-2 group"
                  >
                    <span className="material-symbols-outlined group-hover:text-secondary-fixed transition-colors">
                      {social.icon}
                    </span>
                    <span
                      className="text-base font-semibold"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Visual Element */}
            <div className="h-64 relative overflow-hidden bg-slate-200">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_3uEWnLuGAGC5n3fHda9Nu4gIQeLk0Q6QlPeLm2GJc47x9pdIMR31n0En0EN0mav1-3tzrb_pbYP2_kuDXtzqxtwy-c9fnHBeZUxaaymJBzqo4FxElzwo3-2Uar4qsl0CuRLZ_oSAAG_2xUldrXmQrLEpbw79pcLX9VnYe-R2ikP2qJ2JutaU0EjjQf5V0KE-GInAYw7mrblo0h48aCQR0iW5uN7yLH04uQiyTfiukfdC4BG0Mi67eMUItRhZdXjYu5E6o-FTfEkt"
                alt="Office"
                fill
                className="object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 border border-outline-variant/30 shadow-sm">
            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-semibold text-on-surface-variant block uppercase"
                    style={{ fontFamily: "var(--font-manrope-sans)" }}
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Johnathan Doe"
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-secondary transition-colors py-3 px-0 text-base placeholder:text-outline-variant/50"
                    style={{ fontFamily: "var(--font-manrope-sans)" }}
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold text-on-surface-variant block uppercase"
                    style={{ fontFamily: "var(--font-manrope-sans)" }}
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="j.doe@example.com"
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-secondary transition-colors py-3 px-0 text-base placeholder:text-outline-variant/50"
                    style={{ fontFamily: "var(--font-manrope-sans)" }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="subject"
                  className="text-sm font-semibold text-on-surface-variant block uppercase"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  Inquiry Type
                </label>
                <select
                  id="subject"
                  className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-secondary transition-colors py-3 px-0 text-base text-on-surface appearance-none"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  <option value="">Select a purpose...</option>
                  <option value="speaking">Speaking Engagement</option>
                  <option value="research">Research Collaboration</option>
                  <option value="media">Media / Press Kit Request</option>
                  <option value="other">General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-semibold text-on-surface-variant block uppercase"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows="5"
                  placeholder="Please provide details regarding your proposal or question..."
                  className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-secondary transition-colors py-3 px-0 text-base placeholder:text-outline-variant/50 resize-none"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                ></textarea>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <p
                  className="text-sm font-semibold text-[11px] text-on-surface-variant/70 max-w-[280px]"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  Dr. Das typically responds to inquiries within 48-72 business
                  hours.
                </p>
                <button
                  type="submit"
                  className="group flex items-center gap-4 bg-primary text-on-primary px-8 py-4 text-sm font-semibold hover:bg-secondary transition-all duration-300"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  SEND MESSAGE
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ─── Global Map / Location Visual ─── */}
        <section className="w-full mb-[120px]">
          <div className="bg-surface-container-high h-[400px] w-full flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
            <div className="z-10 text-center">
              <span className="material-symbols-outlined text-secondary text-5xl mb-4 block">
                explore
              </span>
              <h4
                className="text-[32px] font-medium leading-[1.3]"
                style={{ fontFamily: "var(--font-newsreader-serif)" }}
              >
                Global Collaborations
              </h4>
              <p
                className="text-base text-on-surface-variant mt-2"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Connecting ideas from Kerala to the world.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
