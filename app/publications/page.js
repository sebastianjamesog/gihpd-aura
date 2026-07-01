import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export const metadata = {
  title: "Publications & Books | Global institute of human potential development",
  description:
    "Explore the published works and books of Dr. V. Mohan Das — covering entrepreneurship, leadership, alternative medicine, and national vision.",
};

const books = [
  {
    title: "Narendra Modi – The Zealous Indian Visionary",
    desc: "A compelling portrait of India's transformative leader, exploring his vision, governance philosophy, and the policies shaping modern India's trajectory on the world stage.",
    img: "/books/modi-zealous-indian-visionary.png",
  },
  {
    title: "Total Health Through Alternative Medicines",
    desc: "A comprehensive guide to holistic wellness through alternative healing practices including acupuncture, herbal remedies, and integrative medicine for complete well-being.",
    img: "/books/total-health-alternative-medicines.png",
  },
  {
    title: "സമാന്തര ചികിത്സയിലൂടെ സമ്പൂർണ ആരോഗ്യം",
    desc: "The Malayalam edition of Total Health Through Alternative Medicines — making holistic health knowledge accessible to Kerala's readers in their native language.",
    img: "/books/samanthara-chikitsayilude-sampurna-arogyam.png",
  },
  {
    title: "Successful Entrepreneurship",
    desc: "Succesful Enterprenurship is a motivational book by Dr V.Mohandas The Book Describes the various aspect of Business and the Success Stories of various Business men world over.",
    img: "/books/successful-entrepreneurship.png",
  },
];

export default function PublicationsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-8">
        {/* ─── Page Header ─── */}
        <section className="mt-20 text-center space-y-4">
          <span
            className="text-secondary text-sm font-semibold uppercase tracking-[0.2em]"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Literary Works
          </span>
          <h1
            className="text-5xl md:text-[64px] font-semibold leading-[1.1] text-primary"
            style={{ fontFamily: "var(--font-newsreader-serif)" }}
          >
            Publications &amp; Books
          </h1>
          <div className="w-16 h-[1px] bg-secondary mx-auto mt-8"></div>
          <p
            className="max-w-2xl mx-auto text-xl text-on-surface-variant mt-6"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            From entrepreneurship and strategic leadership to holistic health
            and national vision — exploring transformative ideas through
            compelling narratives.
          </p>
        </section>

        {/* ─── Featured Publication ─── */}
        <section className="mt-[120px]">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 p-12">
              <Image
                src="/books/modi-architect-of-indias-resurgence.png"
                alt="Narendra Modi – The Architect of India's Resurgence Book Cover"
                width={500}
                height={667}
                className="w-full aspect-[3/4] object-cover shadow-2xl rounded-sm"
                priority
              />
            </div>
            <div className="w-full md:w-1/2 p-12 space-y-6">
              <span className="bg-secondary-container text-on-secondary-container px-3 py-1 text-xs font-bold uppercase tracking-wider rounded inline-block">
                Latest Release
              </span>
              <h2
                className="text-[48px] font-medium leading-[1.2] text-primary"
                style={{ fontFamily: "var(--font-newsreader-serif)" }}
              >
                Narendra Modi – The Architect of India&apos;s Resurgence
              </h2>
              <p
                className="text-base text-on-surface-variant"
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                An in-depth study of Prime Minister Narendra Modi&apos;s
                leadership and the transformative policies driving India&apos;s
                resurgence as a global power. Dr. Mohan Das examines the
                strategic vision, governance reforms, and nation-building
                initiatives that are reshaping the country&apos;s future.
              </p>
              <div className="flex space-x-4 pt-4">
                <button className="bg-primary text-on-primary px-8 py-3 rounded-[4px] text-sm font-semibold transition-all hover:bg-opacity-90">
                  View Details
                </button>
                <button className="border border-secondary text-secondary px-8 py-3 rounded-[4px] text-sm font-semibold transition-all hover:bg-secondary hover:text-white">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Books Grid ─── */}
        <section className="mt-[120px] mb-[120px]">
          <div className="flex justify-between items-end mb-12">
            <h3
              className="text-[32px] font-medium leading-[1.3] text-primary"
              style={{ fontFamily: "var(--font-newsreader-serif)" }}
            >
              All Publications
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {books.map((book) => (
              <div key={book.title} className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-lg bg-surface-container mb-6 shadow-sm group-hover:shadow-md transition-shadow">
                  <Image
                    src={book.img}
                    alt={book.title}
                    width={400}
                    height={533}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-3">
                  <h4
                    className="text-2xl text-primary"
                    style={{ fontFamily: "var(--font-newsreader-serif)" }}
                  >
                    {book.title}
                  </h4>
                  <p
                    className="text-on-surface-variant line-clamp-3 text-base"
                    style={{ fontFamily: "var(--font-manrope-sans)" }}
                  >
                    {book.desc}
                  </p>
                  <button className="text-secondary text-sm font-semibold flex items-center group/btn">
                    View Details
                    <span className="material-symbols-outlined ml-1 group-hover/btn:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
