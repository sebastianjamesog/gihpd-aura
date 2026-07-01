"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/publications", label: "Publications" },
  { href: "/gallery", label: "Gallery" },
  { href: "/talks", label: "Talks" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-900/10 shadow-sm transition-all duration-300">
      <nav className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="flex flex-col justify-center max-w-[18rem] sm:max-w-none text-slate-900 font-[var(--font-newsreader)] leading-none tracking-[-0.03em]"
          style={{ fontFamily: "var(--font-newsreader-serif)" }}
        >
          <span className="text-[1.08rem] sm:text-[1.22rem] font-semibold">
            GLOBAL INSTITUTE 
          </span>
          <span className="mt-1 text-[0.72rem] sm:text-[0.78rem] font-medium tracking-[0.2em] uppercase text-slate-600">
            of Human Potential Development
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`font-medium uppercase text-xs tracking-widest transition-all duration-300 ${
                  isActive
                    ? "text-amber-600 border-b border-amber-600 pb-1"
                    : "text-slate-600 hover:text-amber-600"
                }`}
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="bg-primary text-on-primary px-6 py-2 rounded-[4px] text-sm font-semibold tracking-wide scale-95 active:scale-90 transition-transform hidden sm:inline-block"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
          >
            Book a Talk
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-primary text-2xl">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-8 py-6 space-y-4 animate-in fade-in slide-in-from-top-2">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`block font-medium uppercase text-xs tracking-widest transition-all duration-300 py-2 ${
                  isActive
                    ? "text-amber-600 border-l-2 border-amber-600 pl-4"
                    : "text-slate-600 hover:text-amber-600 pl-4"
                }`}
                style={{ fontFamily: "var(--font-manrope-sans)" }}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="block bg-primary text-on-primary px-6 py-3 rounded-[4px] text-sm font-semibold tracking-wide text-center mt-4"
            style={{ fontFamily: "var(--font-manrope-sans)" }}
            onClick={() => setMobileOpen(false)}
          >
            Book a Talk
          </Link>
        </div>
      )}
    </header>
  );
}
