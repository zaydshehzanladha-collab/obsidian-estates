"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuxuryScene } from "@/components/obsidian/LuxuryScene";

const EASE = [0.76, 0, 0.24, 1] as const;

const lines = ["Extra-", "ordinary"];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-[#F9F6F2] overflow-hidden"
    >
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="max-w-[1440px] mx-auto px-8 md:px-14 min-h-screen grid grid-cols-1 md:grid-cols-[58%_42%] items-center"
      >
        {/* ── Left: copy ── */}
        <div className="flex flex-col justify-center pt-32 pb-24 md:pt-24 md:pb-0 md:pr-12 relative z-10">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 mb-10"
          >
            <span className="w-10 h-px bg-[#B89A6A]" />
            <span
              className="font-sans font-light text-[#B89A6A] uppercase tracking-[0.38em]"
              style={{ fontSize: "0.6rem" }}
            >
              Est. 1987 · London
            </span>
          </motion.div>

          {/* Headline — mask reveal */}
          <h1
            className="font-serif font-light text-[#111110] leading-[0.88] mb-4 select-none"
            style={{ fontSize: "clamp(4.2rem, 10.5vw, 13.5rem)" }}
          >
            {lines.map((line, i) => (
              <div key={line} className="overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.05, delay: 0.55 + i * 0.1, ease: EASE }}
                >
                  {line}
                </motion.span>
              </div>
            ))}
            <div className="overflow-hidden">
              <motion.span
                className="block italic"
                style={{ color: "#B89A6A" }}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, delay: 0.75, ease: EASE }}
              >
                Residences.
              </motion.span>
            </div>
          </h1>

          {/* Gold rule */}
          <motion.div
            className="w-20 h-px bg-[#B89A6A] mb-8 origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 1.0, ease: EASE }}
          />

          {/* Sub-copy */}
          <motion.p
            className="font-sans font-light text-[#7A7670] leading-relaxed max-w-xs mb-12"
            style={{ fontSize: "0.88rem" }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            The world's most exceptional homes,<br />
            presented with absolute discretion.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25 }}
          >
            <a
              href="#properties"
              className="group inline-flex items-center gap-3 font-sans font-light bg-[#111110] text-[#F9F6F2] px-9 py-4 hover:bg-[#B89A6A] transition-colors duration-500"
              style={{ fontSize: "0.68rem", letterSpacing: "0.25em" }}
            >
              EXPLORE COLLECTION
              <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 font-sans font-light text-[#111110] hover:text-[#B89A6A] transition-colors duration-300"
              style={{ fontSize: "0.68rem", letterSpacing: "0.22em" }}
            >
              PRIVATE CONSULTATION
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-20 flex items-center gap-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.6 }}
          >
            {[
              { value: "£2.4B+", label: "In Transactions" },
              { value: "340+", label: "Estates Placed" },
              { value: "37", label: "Years" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="font-serif font-light text-[#111110]"
                  style={{ fontSize: "1.8rem" }}
                >
                  {s.value}
                </div>
                <div
                  className="font-sans font-light text-[#7A7670] tracking-[0.18em] uppercase mt-0.5"
                  style={{ fontSize: "0.58rem" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: Spline 3D ── */}
        <motion.div
          className="relative hidden md:block h-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.0, delay: 0.2 }}
        >
          {/* Blend gradients — merge scene with cream bg */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6F2] via-[#F9F6F2]/10 to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-[#F9F6F2] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#F9F6F2]/60 to-transparent z-10 pointer-events-none" />

          <LuxuryScene className="w-full h-full" />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.1 }}
      >
        <span
          className="font-sans font-light text-[#7A7670] tracking-[0.35em] uppercase"
          style={{ fontSize: "0.58rem" }}
        >
          Scroll
        </span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-[#7A7670] to-transparent"
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.6, 0.3, 0.6] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{ originY: "top" }}
        />
      </motion.div>
    </section>
  );
}
