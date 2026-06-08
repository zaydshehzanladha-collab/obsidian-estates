"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const pillars = [
  {
    number: "01",
    title: "Absolute Discretion",
    body: "Every transaction is conducted in the strictest confidence. We have represented members of royal families, heads of state, and the world's most recognised names — none of whom appear in our press materials.",
  },
  {
    number: "02",
    title: "Unrivalled Access",
    body: "The most extraordinary properties never reach the open market. Our four-decade network of private relationships grants access to estates that exist only in whisper — and our clients hear them first.",
  },
  {
    number: "03",
    title: "White Glove Service",
    body: "A dedicated senior advisor attends to every detail from private viewings through legal completion. We coordinate architects, solicitors, and security — so you need only decide.",
  },
  {
    number: "04",
    title: "Global Intelligence",
    body: "Private offices in London, New York, Dubai, Monaco, and Hong Kong. Forty years of intimate market knowledge in the world's most coveted postcodes, held in the minds of people who live there.",
  },
];

export function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="bg-[#111110] py-32 md:py-44 relative overflow-hidden"
    >
      {/* Watermark text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-serif font-light text-[#1A1A18] leading-none tracking-[0.1em] whitespace-nowrap"
          style={{ fontSize: "clamp(6rem, 18vw, 22rem)", WebkitTextStroke: "1px #1E1E1C" }}
        >
          OBSIDIAN
        </span>
      </div>

      <div className="max-w-[1440px] mx-auto px-8 md:px-14 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-10"
        >
          <div>
            <div className="flex items-center gap-4 mb-7">
              <span className="w-8 h-px bg-[#B89A6A]" />
              <span
                className="font-sans font-light text-[#B89A6A] tracking-[0.35em] uppercase"
                style={{ fontSize: "0.6rem" }}
              >
                Why Obsidian
              </span>
            </div>
            <h2
              className="font-serif font-light text-[#F9F6F2] leading-[0.9]"
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 5.5rem)" }}
            >
              Four Decades of<br />
              <em>Quiet Excellence</em>
            </h2>
          </div>
          <p
            className="font-sans font-light text-[#7A7670] leading-relaxed max-w-xs"
            style={{ fontSize: "0.83rem" }}
          >
            We have placed over £2.4 billion of exceptional real estate into the hands of those who appreciate it most.
          </p>
        </motion.div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#222220]">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }}
              className="group bg-[#111110] hover:bg-[#161614] transition-colors duration-500 p-12 md:p-14"
            >
              {/* Num */}
              <div
                className="font-serif font-light text-[#1F1F1D] mb-8 leading-none group-hover:text-[#B89A6A]/15 transition-colors duration-500"
                style={{ fontSize: "5.5rem" }}
              >
                {pillar.number}
              </div>

              <h3
                className="font-serif font-light text-[#F9F6F2] mb-4"
                style={{ fontSize: "1.55rem" }}
              >
                {pillar.title}
              </h3>

              <div className="w-7 h-px bg-[#B89A6A] mb-6" />

              <p
                className="font-sans font-light text-[#7A7670] leading-relaxed"
                style={{ fontSize: "0.83rem" }}
              >
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
