"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Properties", "Portfolio", "Services", "About"];

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-[#F9F6F2]/92 backdrop-blur-md border-b border-[#E8E3DC]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 h-[76px] flex items-center justify-between">

        {/* Wordmark */}
        <a href="#" className="flex flex-col leading-none select-none">
          <span
            className="font-serif font-light tracking-[0.38em] text-[#111110]"
            style={{ fontSize: "1.05rem" }}
          >
            OBSIDIAN
          </span>
          <span
            className="font-sans font-medium tracking-[0.45em] uppercase text-[#B89A6A] -mt-0.5"
            style={{ fontSize: "0.52rem" }}
          >
            ESTATES
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative group font-sans font-light text-[#7A7670] hover:text-[#111110] transition-colors duration-400"
              style={{ fontSize: "0.68rem", letterSpacing: "0.2em" }}
            >
              {item.toUpperCase()}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#B89A6A] group-hover:w-full transition-all duration-500 ease-out" />
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-6">
          <div className="w-px h-4 bg-[#E8E3DC]" />
          <a
            href="#contact"
            className="font-sans font-light text-[#111110] hover:text-[#B89A6A] transition-colors duration-300"
            style={{ fontSize: "0.68rem", letterSpacing: "0.2em" }}
          >
            PRIVATE OFFICE
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-1"
        >
          <span
            className={`block w-6 h-px bg-[#111110] transition-all duration-300 origin-center ${
              menuOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#111110] transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#111110] transition-all duration-300 origin-center ${
              menuOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#F9F6F2] border-t border-[#E8E3DC]"
          >
            <div className="px-8 py-8 flex flex-col gap-7">
              {[...links, "Private Office"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "")}`}
                  onClick={() => setMenuOpen(false)}
                  className="font-sans font-light text-[#111110]"
                  style={{ fontSize: "0.75rem", letterSpacing: "0.2em" }}
                >
                  {item.toUpperCase()}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
