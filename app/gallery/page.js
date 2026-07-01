import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export const metadata = {
  title: "Gallery | Global institute of human potential development",
  description:
    "A visual journey through Dr. V. Mohan Das's events, book launches, awards, media appearances, and strategic workshops.",
};

const galleryItems = [
  {
    category: "",
    title: "Honouring Sri K.M Mani Former Finance Minister of Kerala by Dr V.Mohandas at a Function in Kochi Next to him Sri Mouse Joseph Minister of Govt And Dr Varghese Kurian an out standing Business magnet in Behrain and india",
    aspect: "aspect-[4/5]",
    img: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/Know.png",
  },
  {
    category: "Awards",
    title: "Dr Mohandas is with the Speaker of Beharin",
    aspect: "aspect-square",
    img: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/Speaker.png",
  },
  {
    category: "Media",
    title: "",
    aspect: "aspect-[3/4]",
    img: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/ModiLaunch.png",
  },
  {
    category: "Events",
    title: "",
    aspect: "aspect-video",
    img: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/RevenueMinsterLaunch.png",
  },
  {
    category: "Moments",
    title: "",
    aspect: "aspect-[4/5]",
    img: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/DontKnow.png",
  },
  {
    category: "Awards",
    title: "",
    aspect: "aspect-square",
    img: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/Dont.png",
  },
];

// filterTabs removed — categories hidden on gallery page

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-8 pt-24 pb-32">
        {/* ─── Gallery Header ─── */}
        <div className="text-center mb-16">
          <span
            className="text-sm font-semibold text-secondary uppercase tracking-[0.2em] block mb-4"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Visual Journey
          </span>
          <h1
            className="text-5xl md:text-[64px] font-semibold leading-[1.1] text-on-background mb-6"
            style={{ fontFamily: "var(--font-newsreader-serif)" }}
          >
            Gallery
          </h1>
          <p
            className="text-xl text-on-surface-variant max-w-2xl mx-auto italic"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Events • Recognitions • Moments
          </p>
          <div className="w-12 h-[1px] bg-outline-variant mx-auto mt-8"></div>
        </div>

        {/* Filter tabs removed — showing all gallery items */}

        {/* ─── Masonry Grid ─── */}
        <div className="masonry-grid">
          {galleryItems.map((item, i) => (
            <div
              key={`${i}-${item.title || item.img}`}
              className="masonry-item group relative overflow-hidden bg-white shadow-sm border border-surface-container-high rounded-lg p-3"
            >
              <Image
                src={item.img}
                alt={item.title}
                width={500}
                height={600}
                className={`w-full ${item.aspect} object-cover rounded-sm mb-4 transition-all duration-700`}
              />
              <div className="px-2 pb-2">
                {/* category label removed */}
                <h3
                  className="text-xl text-on-surface leading-tight"
                  style={{ fontFamily: "var(--font-newsreader-serif)" }}
                >
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Load more removed */}
      </main>
      <Footer />
    </>
  );
}
