import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Talks & Training Programs | Global institute of human potential development",
  description:
    "Explore Dr. V. Mohan Das's keynote talks, executive training programs, and workshops on entrepreneurship, financial management, and strategic leadership.",
};

const topics = [
  {
    icon: "rocket_launch",
    title: "Entrepreneurship Development",
    desc: "Transforming abstract ideas into sustainable business models. Dr. Das explores the nuances of risk management, scaling strategies, and the psychology of the modern founder.",
    link: "Module details",
  },
  {
    icon: "account_balance",
    title: "Financial Management",
    desc: "A masterclass in fiscal responsibility and capital allocation. This program simplifies complex financial instruments for executives and small business owners alike.",
    link: "Curriculum",
  },
  {
    icon: "strategy",
    title: "Leadership & Strategy",
    desc: "Navigating institutional change with foresight. Dr. Das provides frameworks for long-term visioning, culture building, and ethical decision-making in volatile markets.",
    link: "Learn More",
  },
];

const stats = [
  { value: "1000+", label: "Individuals Trained" },
  { value: "50+", label: "Institutions Served" },
  { value: "200+", label: "Workshops Led" },
  { value: "15+", label: "Global Programs" },
];

export default function TalksPage() {
  return (
    <>
      <Navbar />

      {/* ─── Header Section ─── */}
      <header className="py-[120px] px-8 text-center max-w-7xl mx-auto">
        <span
          className="text-secondary text-sm font-semibold uppercase tracking-[0.2em] mb-4 block"
          style={{ fontFamily: "var(--font-manrope-sans)" }}
        >
          Knowledge Sharing
        </span>
        <h1
          className="text-5xl md:text-[64px] font-semibold leading-[1.1] text-on-surface mb-6"
          style={{ fontFamily: "var(--font-newsreader-serif)" }}
        >
          Talks &amp; Training Programs
        </h1>
        <p
          className="text-[32px] font-medium leading-[1.3] text-on-surface-variant max-w-2xl mx-auto italic font-light"
          style={{ fontFamily: "var(--font-newsreader-serif)" }}
        >
          Empowering the next generation of leaders through strategic insight,
          financial wisdom, and entrepreneurial resilience.
        </p>
        <div className="w-16 h-px bg-secondary-fixed-dim mx-auto mt-12"></div>
      </header>

      {/* ─── Topics Section ─── */}
      <section className="max-w-7xl mx-auto px-8 pb-[120px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topics.map((topic) => (
            <div
              key={topic.title}
              className="bg-surface-container-lowest p-10 shadow-sm border border-outline-variant/30 group hover:shadow-lg transition-all duration-500 rounded-lg"
            >
              <div className="mb-8">
                <span className="material-symbols-outlined text-secondary text-4xl">
                  {topic.icon}
                </span>
              </div>
              <h3
                className="text-[32px] font-medium leading-[1.3] mb-4 text-on-surface"
                style={{ fontFamily: "var(--font-newsreader-serif)" }}
              >
                {topic.title}
              </h3>
              <p
                className="text-base text-on-surface-variant leading-relaxed"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                {topic.desc}
              </p>
              <div className="mt-8 pt-8 border-t border-outline-variant/20">
                <a
                  href="#"
                  className="text-secondary text-sm font-semibold uppercase flex items-center gap-2 group-hover:gap-4 transition-all"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  {topic.link}{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Impact Section ─── */}
      <section className="bg-primary-container text-on-primary py-[120px] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAii1AtYtLEYSvguNYC67vdn_Lzv9vq4IjqVwI_SkUh6h2b-tLqjfgL5rjmgQpnEwk5HhixEo10W8jWCosROVImrYo9A8cK7ccYMP8ipDf0CSwvaVQsPSW4bEsuCK6xWo8OQQaJu_tVqQUgQID6y11VekJwRQklc8vq6tqLn_mTzpmNSl-A4-2l1yPfDTtRHIZrC9_o8QmRPnGELAQ0rfbQCeLOou1L2PefuPQu-xzYN6SXaNI5Tgu9_YyCWC0KP1Rze8zo6Zpz1miM"
            alt=""
            fill
            className="object-cover grayscale"
          />
        </div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span
                className="text-on-primary-container text-sm font-semibold uppercase tracking-[0.2em] mb-4 block"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Measurable Impact
              </span>
              <h2
                className="text-[48px] font-medium leading-[1.2] mb-8"
                style={{ fontFamily: "var(--font-newsreader-serif)" }}
              >
                Decades of Academic and Practical Excellence.
              </h2>
              <p
                className="text-xl text-on-primary-container max-w-lg"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Dr. Das bridges the gap between theoretical pedagogy and
                real-world execution, delivering workshops that result in
                immediate institutional growth.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l border-on-primary-container/20 pl-8"
                >
                  <div
                    className="text-4xl md:text-[64px] font-semibold leading-[1.1] text-secondary-container"
                    style={{ fontFamily: "var(--font-newsreader-serif)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-sm font-semibold text-on-primary-container uppercase tracking-widest mt-2"
                    style={{ fontFamily: "var(--font-manrope-sans)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Detailed Programs ─── */}
      <section className="max-w-7xl mx-auto px-8 py-[120px]">
        <div className="space-y-24">
          {/* Program 1 */}
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGMBNlMkBb9-51EIXlFiDasApWqz3TbZIlotYeiHapFl3bp0und0KfVd_yT5cRQcjVgSHItsG-ThjaeQYNIB_93u5pRfhG5p0NHbxAcWLfeTV855ZymzCSU_yWqG18v-odA5oyAfItZUHYjKzoL-DbwJdI_LLrUAZd8N8PeGqIP_q6h6zuQtF8wpmQhEpxL5SCLdN-_wD62KbDeyZ2RF0lDLSiacswoNU1OXnJy1kelkuUINDs0R8ext2cFfDvPGexpHMix2Ch7r3c"
                alt="Mastering Corporate Governance"
                width={600}
                height={450}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="w-full md:w-1/2">
              <span
                className="text-secondary text-sm font-semibold uppercase tracking-widest mb-4 block"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Executive Program
              </span>
              <h2
                className="text-[48px] font-medium leading-[1.2] mb-6"
                style={{ fontFamily: "var(--font-newsreader-serif)" }}
              >
                Mastering Corporate Governance
              </h2>
              <p
                className="text-base text-on-surface-variant mb-8 leading-relaxed"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                A specialized track designed for board members and C-suite
                executives focusing on ethical frameworks, risk assessment in
                global markets, and sustainable shareholder value. This program
                combines case study analysis with direct mentorship from Dr.
                Das.
              </p>
              <button className="bg-primary text-on-primary px-8 py-3 rounded-[4px] text-sm font-semibold hover:opacity-90 transition-opacity">
                View Curriculum
              </button>
            </div>
          </div>

          {/* Program 2 */}
          <div className="flex flex-col md:flex-row-reverse gap-16 items-center">
            <div className="w-full md:w-1/2 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5eFa1PqV6RzUKgw6Cs7pbHG2E1qMVm5SbStHqohZcbtKDknjVklWLXJoAGYGAsImoIxGyU2c0vXLtFQ-U7F0lfrcyaKusxf3OTuVNhfOZr8c3sw9e1qIlFBlnjbP_TgNkvGtnLYwzEU00bv8VI86fRv5b7IWA_8LhbSE44RqmaGMz7z1PK6tYRG4h9aFYkTosbUZA-XLBATFHDTV0erwQ5OY-kfe-ts4kfg3Oslek4jC5rrgstrHzXvpCSOj1nLATZ8jIOHlIDiES"
                alt="The Future of Value Creation"
                width={600}
                height={450}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="w-full md:w-1/2">
              <span
                className="text-secondary text-sm font-semibold uppercase tracking-widest mb-4 block"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Keynote Address
              </span>
              <h2
                className="text-[48px] font-medium leading-[1.2] mb-6"
                style={{ fontFamily: "var(--font-newsreader-serif)" }}
              >
                The Future of Value Creation
              </h2>
              <p
                className="text-base text-on-surface-variant mb-8 leading-relaxed"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                In this high-impact talk, Dr. Das outlines how the intersection
                of technology and human-centric values will define the next
                fifty years of economic progress. Perfect for large-scale
                conferences and annual summits seeking a vision-casting
                experience.
              </p>
              <button className="border border-secondary text-secondary px-8 py-3 rounded-[4px] text-sm font-semibold hover:bg-secondary hover:text-white transition-all">
                Request Availability
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Invite CTA ─── */}
      <section className="max-w-5xl mx-auto px-8 mb-[120px]">
        <div className="bg-surface-container p-16 text-center rounded-xl border border-outline-variant/30">
          <h2
            className="text-[48px] font-medium leading-[1.2] mb-6"
            style={{ fontFamily: "var(--font-newsreader-serif)" }}
          >
            Invite Dr. Das for your next event
          </h2>
          <p
            className="text-xl text-on-surface-variant mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Currently accepting inquiries for 2024 academic seminars, corporate
            training workshops, and international keynote addresses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-primary text-on-primary px-10 py-4 rounded-[4px] text-sm font-semibold text-lg scale-95 active:scale-90 transition-transform"
            >
              Request Booking
            </Link>
            <button className="bg-white text-primary border border-outline-variant px-10 py-4 rounded-[4px] text-sm font-semibold text-lg hover:bg-surface-container-low transition-colors">
              Download Speaker Kit
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
