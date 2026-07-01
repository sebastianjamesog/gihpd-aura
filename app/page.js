import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ─── Hero Section ─── */}
        <section className="max-w-7xl mx-auto px-8 py-20 md:py-32 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span
                className="text-secondary text-sm font-semibold uppercase tracking-[0.2em]"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Author | Entrepreneur | Trainer
              </span>
              <h1
                className="text-5xl md:text-[64px] font-semibold leading-[1.1] text-primary"
                style={{ fontFamily: "var(--font-newsreader-serif)" }}
              >
                Dr. V. Mohan Das
              </h1>
              <p
                className="text-xl leading-relaxed text-on-surface-variant max-w-lg"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Shaping Future Entrepreneurs Through Knowledge &amp; Vision.
                Bridging the gap between intellectual depth and strategic
                execution.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/publications"
                className="bg-primary text-on-primary px-8 py-4 rounded-[4px] text-sm font-semibold hover:opacity-90 transition-opacity"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Explore Publications
              </Link>
              <Link
                href="/about"
                className="border border-secondary text-secondary px-8 py-4 rounded-[4px] text-sm font-semibold hover:bg-secondary-container transition-colors"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                View Profile
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-secondary-container/20 rounded-full blur-3xl -z-10"></div>
            <Image
              src="https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/HeroPic.png"
              alt="Dr. V. Mohan Das"
              width={600}
              height={700}
              className="w-full h-auto object-cover rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              priority
            />
          </div>
        </section>

        {/* ─── Authority Stats Bar ─── */}
        <section className="bg-primary-container text-on-tertiary py-12">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "5+", label: "Books Published" },
              { value: "1000+", label: "People Impacted" },
              { value: "10+", label: "Years Experience" },
              { value: "National", label: "Recognition" },
            ].map((stat) => (
              <div key={stat.label} className="space-y-2">
                <div
                  className="text-[32px] font-medium leading-[1.3] text-secondary-fixed"
                  style={{ fontFamily: "var(--font-newsreader-serif)" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-sm font-semibold uppercase tracking-wider opacity-80"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Featured Books ─── */}
        <section className="max-w-7xl mx-auto px-8 py-[120px]">
          <div className="text-center mb-16">
            <span
              className="text-secondary text-sm font-semibold uppercase tracking-widest block mb-4"
              style={{ fontFamily: "var(--font-manrope-sans)" }}
            >
              Literary Works
            </span>
            <h2
              className="text-[48px] font-medium leading-[1.2]"
              style={{ fontFamily: "var(--font-newsreader-serif)" }}
            >
              Featured Books
            </h2>
            <div className="w-12 h-0.5 bg-secondary mx-auto mt-6"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              {
                title: "Narendra Modi – The Architect of India\u2019s Resurgence",
                img: "/books/modi-architect-of-indias-resurgence.png",
              },
              {
                title: "Narendra Modi – The Zealous Indian Visionary",
                img: "/books/modi-zealous-indian-visionary.png",
              },
              {
                title: "Total Health Through Alternative Medicines",
                img: "/books/total-health-alternative-medicines.png",
              },
              {
                title: "\u0D38\u0D2E\u0D3E\u0D28\u0D4D\u0D24\u0D30 \u0D1A\u0D3F\u0D15\u0D3F\u0D24\u0D4D\u0D38\u0D2F\u0D3F\u0D32\u0D42\u0D1F\u0D46 \u0D38\u0D2E\u0D4D\u0D2A\u0D42\u0D7C\u0D23 \u0D06\u0D30\u0D4B\u0D17\u0D4D\u0D2F\u0D02",
                img: "/books/samanthara-chikitsayilude-sampurna-arogyam.png",
              },
              {
                title: "Successful Entrepreneurship",
                img: "/books/successful-entrepreneurship.png",
              },
            ].map((book) => (
              <div key={book.title} className="group text-center">
                <div className="aspect-[3/4] overflow-hidden rounded-lg bg-surface-container mb-5 shadow-md group-hover:shadow-xl transition-shadow duration-300">
                  <Image
                    src={book.img}
                    alt={book.title}
                    width={300}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3
                  className="text-base font-medium text-primary leading-snug px-1"
                  style={{ fontFamily: "var(--font-newsreader-serif)" }}
                >
                  {book.title}
                </h3>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link
              href="/publications"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-[4px] text-sm font-semibold hover:bg-primary hover:text-on-primary transition-all"
              style={{ fontFamily: "var(--font-manrope-sans)" }}
            >
              View All Publications
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </section>

        {/* ─── About Preview ─── */}
        <section className="bg-surface-container-low py-[120px]">
          <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1 relative">
              <Image
                src="https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/HeroPic.png"
                alt="About Dr. Mohan"
                width={600}
                height={500}
                className="w-full rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-xl shadow-lg hidden lg:block">
                <div
                  className="text-[64px] font-semibold leading-none text-secondary"
                  style={{ fontFamily: "var(--font-newsreader-serif)" }}
                >
                  PhD
                </div>
                <div
                  className="text-sm font-semibold uppercase tracking-widest mt-2"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  Academic Excellence
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-8">
              <div>
                <span
                  className="text-secondary text-sm font-semibold uppercase tracking-widest block mb-4"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  The Journey
                </span>
                <h2
                  className="text-[48px] font-medium leading-[1.2] mb-6"
                  style={{ fontFamily: "var(--font-newsreader-serif)" }}
                >
                  Intellectual Depth Meets Strategic Precision
                </h2>
                <p
                  className="text-xl text-on-surface-variant leading-relaxed"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  Dr. V. Mohan Das is a multi-faceted leader whose expertise
                    spans across various domains. From academic rigor to
                    real-world business success, he bridges the gap between vision
                    and execution.
                </p>
              </div>
              <ul className="space-y-4">
                {[
                  "MSc, MBA, PhD, MD Acupuncture",
                  "Global Entrepreneurship Expert",
                  "National Financial Strategist",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 text-base"
                    style={{ fontFamily: "var(--font-manrope-sans)" }}
                  >
                    <span
                      className="material-symbols-outlined text-secondary filled"
                      style={{
                        fontVariationSettings: "'FILL' 1",
                      }}
                    >
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="inline-block bg-primary text-on-primary px-8 py-4 rounded-[4px] text-sm font-semibold hover:opacity-90 transition-opacity"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                Read Full Bio
              </Link>
            </div>
          </div>
        </section>

        {/* ─── Recognitions ─── */}
        <section className="max-w-7xl mx-auto px-8 py-[120px]">
          <div className="text-center mb-16">
            <span
              className="text-secondary text-sm font-semibold uppercase tracking-widest block mb-4"
              style={{ fontFamily: "var(--font-manrope-sans)" }}
            >
              Milestones
            </span>
            <h2
              className="text-[48px] font-medium leading-[1.2]"
              style={{ fontFamily: "var(--font-newsreader-serif)" }}
            >
              National Recognitions
            </h2>
            <div className="w-12 h-0.5 bg-secondary mx-auto mt-6"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                img: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/RevenueMinsterLaunch.png",
                title: "Kerala Revenue Minister",
                desc: "Book Launched by Hon. Minister",
              },
              {
                img: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/ModiLaunch.png",
                title: "Prime Minister's Recognition",
                desc: "Book Unveiled by the Hon. Prime Minister",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-xl group bg-white shadow-sm border border-outline-variant"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  width={700}
                  height={400}
                  className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3
                    className="text-white text-[32px] font-medium leading-[1.3]"
                    style={{ fontFamily: "var(--font-newsreader-serif)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-white/80 text-sm font-semibold uppercase tracking-widest mt-2"
                    style={{ fontFamily: "var(--font-manrope-sans)" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Gallery Preview ─── */}
        <section className="bg-primary-container py-[120px]">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-6">
              <div>
                <span
                  className="text-secondary-fixed text-sm font-semibold uppercase tracking-widest block mb-4"
                  style={{ fontFamily: "var(--font-manrope-sans)" }}
                >
                  Moments
                </span>
                <h2
                  className="text-[48px] font-medium leading-[1.2] text-on-tertiary"
                  style={{ fontFamily: "var(--font-newsreader-serif)" }}
                >
                  Insights &amp; Interactions
                </h2>
              </div>
              <Link
                href="/gallery"
                className="border border-on-tertiary/20 text-on-tertiary px-8 py-4 rounded-[4px] text-sm font-semibold hover:bg-white/10 transition-colors"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                View Full Gallery
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/ModiLaunch.png",
                "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/RevenueMinsterLaunch.png",
                "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/DontKnow.png",
                "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/Speaker.png",
              ].map((src, i) => (
                <Image
                  key={i}
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  width={400}
                  height={256}
                  className="w-full h-64 object-cover rounded-lg hover:opacity-80 transition-opacity"
                />
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA Section ─── */}
        <section className="max-w-5xl mx-auto px-8 py-[120px] text-center">
          <h2
            className="text-4xl md:text-[64px] font-semibold leading-[1.1] mb-8"
            style={{ fontFamily: "var(--font-newsreader-serif)" }}
          >
            Empowering the Next Generation of Leaders
          </h2>
          <p
            className="text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Ready to transform your vision into a viable business reality?
            Connect for keynote talks, strategic consultations, or workshop
            inquiries.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              href="/talks"
              className="bg-primary text-on-primary px-10 py-5 rounded-[4px] text-sm font-semibold hover:scale-105 transition-transform flex items-center gap-3"
            >
              <span className="material-symbols-outlined">campaign</span>
              Invite for Talks
            </Link>
            <Link
              href="/contact"
              className="border-2 border-primary text-primary px-10 py-5 rounded-[4px] text-sm font-semibold hover:bg-primary hover:text-on-primary transition-all flex items-center gap-3"
            >
              <span className="material-symbols-outlined">mail</span>
              Contact Now
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
