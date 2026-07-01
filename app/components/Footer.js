import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 w-full py-16 px-8 mt-20">
      <div
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12"
        style={{ fontFamily: "var(--font-manrope-sans)" }}
      >
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-1 space-y-6">
          <Link
            href="/"
            className="text-lg font-bold text-slate-900"
            style={{ fontFamily: "var(--font-newsreader-serif)" }}
          >
            Dr. V. Mohan Das
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed">
            Author, Entrepreneur, and Visionary Trainer dedicated to shaping the
            leaders of tomorrow through timeless wisdom and strategic action.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-amber-600 hover:border-amber-600 transition-all"
              aria-label="Share"
            >
              <span className="material-symbols-outlined text-[20px]">
                share
              </span>
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-amber-600 hover:border-amber-600 transition-all"
              aria-label="Connect"
            >
              <span className="material-symbols-outlined text-[20px]">
                person_add
              </span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-slate-900 font-bold uppercase text-xs tracking-[0.2em]">
            Quick Links
          </h4>
          <nav className="flex flex-col space-y-3">
            <Link
              href="/about"
              className="text-slate-500 hover:text-slate-900 transition-colors text-sm"
            >
              About Me
            </Link>
            <Link
              href="/publications"
              className="text-slate-500 hover:text-slate-900 transition-colors text-sm"
            >
              My Publications
            </Link>
            <Link
              href="/talks"
              className="text-slate-500 hover:text-slate-900 transition-colors text-sm"
            >
              Upcoming Talks
            </Link>
          </nav>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-slate-900 font-bold uppercase text-xs tracking-[0.2em]">
            Contact Info
          </h4>
          <div className="space-y-3 text-slate-500 text-sm">
            <p className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[18px]">
                mail
              </span>
              globalinstitute984@gmail.com
            </p>
            <p className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[18px]">
                location_on
              </span>
              Parinamam Road, Kaloor, Kochi 682017
            </p>
            <p className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[18px]">
                call
              </span>
              +91 9847335788
            </p>
          </div>
        </div>

        {/* Legal */}
        <div className="space-y-6">
          <h4 className="text-slate-900 font-bold uppercase text-xs tracking-[0.2em]">
            Legal
          </h4>
          <nav className="flex flex-col space-y-3">
            <a
              href="#"
              className="text-slate-500 hover:text-slate-900 transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-slate-900 transition-colors text-sm"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-slate-900 transition-colors text-sm"
            >
              Press Kit
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-slate-900 transition-colors text-sm"
            >
              Sitemap
            </a>
          </nav>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-xs">
          © {new Date().getFullYear()} Dr. V. Mohan Das. All rights reserved.
        </p>
        <div className="text-slate-400 text-xs flex items-center gap-2">
          Designed for Excellence{" "}
          <span className="w-1 h-1 bg-amber-500 rounded-full"></span> Crafted
          for Impact
        </div>
      </div>
    </footer>
  );
}
