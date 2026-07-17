import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export const metadata = {
  title: "About Dr. V. Mohan Das | GIHPD",
  description:
    "Learn about Dr. V. Mohan Das — Founder of GIHPD (Global Institute of Human Potential Development). MSc, MBA, PhD, MD Acupuncture. Author, Entrepreneur & Trainer dedicated to transforming entrepreneurship education in India.",
  keywords: [
    "GIHPD",
    "Global Institute of Human Potential Development",
    "Dr. V. Mohan Das",
    "About Dr Mohan Das",
    "Kerala Entrepreneur",
    "PhD Author India",
  ],
  openGraph: {
    title: "About Dr. V. Mohan Das | GIHPD",
    description:
      "MSc, MBA, PhD, MD Acupuncture. Author, Entrepreneur & Trainer. Founder of GIHPD — Global Institute of Human Potential Development.",
    images: [
      {
        url: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/HeroPic.png",
        width: 1200,
        height: 630,
        alt: "Dr. V. Mohan Das – GIHPD",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-8">
        {/* ─── Header Banner ─── */}
        <header className="py-24 text-center">
          <span
            className="text-sm font-semibold text-secondary uppercase tracking-[0.2em] mb-4 block"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Biographical Profile
          </span>
          <h1
            className="text-5xl md:text-[64px] font-semibold leading-[1.1] text-primary mb-6"
            style={{ fontFamily: "var(--font-newsreader-serif)" }}
          >
            About Dr. V. Mohan Das
          </h1>
          <p
            className="text-xl text-on-surface-variant max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Author | Entrepreneur | Trainer
          </p>
          <div className="w-16 h-px bg-secondary mx-auto mt-12"></div>
        </header>

        {/* ─── Profile Section ─── */}
        <section className="mb-[120px] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="relative group">
              <div className="absolute -inset-4 bg-secondary-container/20 rounded-xl -z-10 transition-transform group-hover:scale-105"></div>
              <Image
                src="https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/HeroPic.png"
                alt="Dr. V. Mohan Das"
                width={500}
                height={625}
                className="w-full h-auto rounded-lg shadow-xl object-cover aspect-[4/5]"
                priority
              />
            </div>
          </div>
          <div className="md:col-span-7 flex flex-col justify-center">
            <h2
              className="text-[48px] font-medium leading-[1.2] text-primary mb-8"
              style={{ fontFamily: "var(--font-newsreader-serif)" }}
            >
              Bridging Ancient Wisdom &amp; Modern Enterprise
            </h2>
            <div
              className="space-y-6 text-on-surface-variant text-base leading-relaxed"
              style={{ fontFamily: "var(--font-manrope-sans)" }}
            >
              <p>
                With over three decades of interdisciplinary expertise, Dr. V.
                Mohan Das has established himself as a prominent voice in both
                the literary and entrepreneurial landscapes. His journey is
                defined by a relentless pursuit of knowledge and its practical
                application in the real world.
              </p>
              <p>
                As an author, he explores the intricate intersections of human
                potential and strategic growth. His entrepreneurial ventures
                reflect a commitment to innovation, while his training programs
                have empowered thousands to achieve their professional and
                personal goals.
              </p>
              <p>
                His unique background—spanning traditional medicine, management,
                and advanced research—allows him to provide insights that are as
                holistic as they are commercially astute. Dr. Das believes that
                true success lies at the confluence of disciplined training and
                visionary leadership.
              </p>
            </div>
            <div className="mt-10 flex gap-6">
              {[
                { value: "30+", label: "Years Experience" },
                { value: "12", label: "Published Works" },
                { value: "500+", label: "Seminars Led" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-6">
                  <div className="flex flex-col">
                    <span
                      className="text-[32px] font-medium leading-[1.3] text-primary"
                      style={{ fontFamily: "var(--font-newsreader-serif)" }}
                    >
                      {stat.value}
                    </span>
                    <span
                      className="text-sm font-semibold text-secondary uppercase"
                      style={{ fontFamily: "var(--font-manrope-sans)" }}
                    >
                      {stat.label}
                    </span>
                  </div>
                  {i < 2 && (
                    <div className="w-px h-12 bg-outline-variant ml-6"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Credentials Section ─── */}
        <section className="mb-[120px]">
          <div className="text-center mb-16">
            <span
              className="text-sm font-semibold text-secondary uppercase tracking-widest"
              style={{ fontFamily: "var(--font-manrope-sans)" }}
            >
              Academic Excellence
            </span>
            <h2
              className="text-[48px] font-medium leading-[1.2] text-primary mt-4"
              style={{ fontFamily: "var(--font-newsreader-serif)" }}
            >
              Professional Credentials
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "school",
                title: "PhD",
                desc: "Doctor of Philosophy, focusing on strategic leadership and innovation systems.",
              },
              {
                icon: "business_center",
                title: "MBA",
                desc: "Master of Business Administration, specializing in organizational behavior.",
              },
              {
                icon: "medical_services",
                title: "MD (Acu)",
                desc: "Doctor of Medicine in Acupuncture, bridging holistic and clinical approaches.",
              },
              {
                icon: "science",
                title: "MSc",
                desc: "Master of Science, providing the rigorous analytical foundation for his research.",
              },
            ].map((cred) => (
              <div
                key={cred.title}
                className="bg-surface-container-lowest p-8 rounded-lg border border-slate-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                  <span className="material-symbols-outlined">
                    {cred.icon}
                  </span>
                </div>
                <h3
                  className="text-[32px] font-medium leading-[1.3] text-primary mb-2"
                  style={{ fontFamily: "var(--font-newsreader-serif)" }}
                >
                  {cred.title}
                </h3>
                <p
                  className="text-base text-on-surface-variant"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  {cred.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Impact Statement ─── */}
        <section className="mb-[120px] py-24 bg-primary-container rounded-xl px-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-container/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-on-tertiary-container/5 rounded-full blur-3xl -ml-32 -mb-32"></div>
          <span className="material-symbols-outlined text-secondary-container text-6xl mb-8 block">
            format_quote
          </span>
          <blockquote
            className="text-4xl md:text-[64px] font-semibold leading-[1.1] text-on-tertiary max-w-4xl mx-auto italic"
            style={{ fontFamily: "var(--font-newsreader-serif)" }}
          >
            &ldquo;Transforming knowledge into real-world entrepreneurial
            success.&rdquo;
          </blockquote>
          <p
            className="mt-8 text-sm font-semibold text-secondary uppercase tracking-[0.3em]"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            The Philosophy of Impact
          </p>
        </section>

        {/* ─── Mission & Vision ─── */}
        <section className="mb-[120px] grid grid-cols-1 md:grid-cols-2 gap-16">
          {[
            {
              title: "Mission",
              text: "To democratize access to elite strategic wisdom, enabling aspiring entrepreneurs and professionals to navigate modern complexities with the clarity of a scholar and the precision of a seasoned executive. We strive to create ecosystems where ideas flourish into sustainable impact.",
            },
            {
              title: "Vision",
              text: "To be the global catalyst for intellectual and professional transformation, where every student and mentee becomes a vanguard of ethical innovation, bridging the gap between theoretical excellence and practical triumph.",
            },
          ].map((section) => (
            <div key={section.title} className="space-y-6">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-secondary"></div>
                <h2
                  className="text-[48px] font-medium leading-[1.2] text-primary"
                  style={{ fontFamily: "var(--font-newsreader-serif)" }}
                >
                  {section.title}
                </h2>
              </div>
              <p
                className="text-xl text-on-surface-variant leading-relaxed"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                {section.text}
              </p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
