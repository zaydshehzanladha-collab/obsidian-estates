"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const testimonials = [
  {
    quote:
      "Obsidian found us a property that did not yet exist on any market. Their discretion and depth of network are simply unlike anything we had encountered elsewhere. A remarkable operation.",
    author: "Lord & Lady Hartwell",
    transaction: "Belgravia, London — £19.5M",
    initial: "H",
  },
  {
    quote:
      "The entire process was managed with a level of sophistication and sensitivity we had not experienced with any other agency. They understood precisely what we required — often before we did.",
    author: "Sheikh A. Al-Mansoori",
    transaction: "Cap d'Antibes, France — €38M",
    initial: "A",
  },
  {
    quote:
      "We have worked with many estate agents over the years across three continents. Obsidian operates in an entirely different register. Remarkable in every respect.",
    author: "Mr. & Mrs. Thornton-Clarke",
    transaction: "Cotswolds Estate — £12.8M",
    initial: "T",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-[#F9F6F2] py-32 md:py-44 relative overflow-hidden"
    >
      {/* Decorative large quotemark */}
      <div
        aria-hidden
        className="absolute top-16 right-10 md:right-20 font-serif text-[#E8E3DC] select-none pointer-events-none leading-none"
        style={{ fontSize: "clamp(10rem, 22vw, 26rem)" }}
      >
        &ldquo;
      </div>

      <div className="max-w-[1440px] mx-auto px-8 md:px-14 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-7">
            <span className="w-8 h-px bg-[#B89A6A]" />
            <span
              className="font-sans font-light text-[#B89A6A] tracking-[0.35em] uppercase"
              style={{ fontSize: "0.6rem" }}
            >
              Client Voices
            </span>
          </div>
          <h2
            className="font-serif font-light text-[#111110] leading-[0.9]"
            style={{ fontSize: "clamp(2.6rem, 5.5vw, 5.5rem)" }}
          >
            Trusted by Those<br />
            <em>Who Demand More</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[60%_40%] gap-16 md:gap-24 items-start">

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <blockquote
                  className="font-serif font-light text-[#111110] leading-[1.45] mb-12"
                  style={{ fontSize: "clamp(1.25rem, 2.4vw, 2.15rem)" }}
                >
                  &ldquo;{testimonials[active].quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-5">
                  <div className="w-9 h-9 rounded-full bg-[#111110] flex items-center justify-center shrink-0">
                    <span className="font-serif text-sm font-light text-[#F9F6F2]">
                      {testimonials[active].initial}
                    </span>
                  </div>
                  <div>
                    <p
                      className="font-sans font-light text-[#111110] tracking-[0.08em]"
                      style={{ fontSize: "0.75rem" }}
                    >
                      {testimonials[active].author}
                    </p>
                    <p
                      className="font-sans font-light text-[#B89A6A] tracking-[0.08em] mt-0.5"
                      style={{ fontSize: "0.65rem" }}
                    >
                      {testimonials[active].transaction}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Selectors */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
            className="flex flex-col gap-3"
          >
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`text-left p-6 border transition-all duration-400 ${
                  active === i
                    ? "border-[#B89A6A] bg-[#F0EBE3]"
                    : "border-[#E8E3DC] hover:border-[#C8C3BC] bg-transparent"
                }`}
              >
                <p
                  className="font-sans font-light text-[#B89A6A] tracking-[0.2em] uppercase mb-2"
                  style={{ fontSize: "0.58rem" }}
                >
                  {t.transaction}
                </p>
                <p
                  className="font-sans font-light text-[#111110] tracking-[0.06em]"
                  style={{ fontSize: "0.75rem" }}
                >
                  {t.author}
                </p>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
