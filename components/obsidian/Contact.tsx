"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const fields = [
  { id: "name", label: "Full Name", type: "text", required: true },
  { id: "email", label: "Email Address", type: "email", required: true },
  { id: "telephone", label: "Telephone", type: "tel", required: false },
];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-[#0E0E0D] py-32 md:py-44 relative overflow-hidden"
    >
      {/* Architectural grid texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, #F9F6F2 0, transparent 1px, transparent 88px),
            repeating-linear-gradient(90deg, #F9F6F2 0, transparent 1px, transparent 88px)`,
        }}
      />

      <div className="max-w-[1440px] mx-auto px-8 md:px-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-28 items-start">

          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="flex items-center gap-4 mb-9">
              <span className="w-8 h-px bg-[#B89A6A]" />
              <span
                className="font-sans font-light text-[#B89A6A] tracking-[0.35em] uppercase"
                style={{ fontSize: "0.6rem" }}
              >
                Private Office
              </span>
            </div>

            <h2
              className="font-serif font-light text-[#F9F6F2] leading-[0.9] mb-9"
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 5.5rem)" }}
            >
              Begin a<br />
              <em>Conversation</em>
            </h2>

            <p
              className="font-sans font-light text-[#7A7670] leading-relaxed mb-16 max-w-xs"
              style={{ fontSize: "0.83rem" }}
            >
              Our private office is available by appointment. Every enquiry is
              handled personally by a senior advisor and treated with the
              strictest confidence.
            </p>

            <div className="flex flex-col gap-9">
              {[
                {
                  label: "London Office",
                  value: "17 Curzon Street, Mayfair, W1J 5HT",
                },
                { label: "Private Line", value: "+44 (0)20 7890 3456" },
                { label: "Email", value: "private@obsidianestates.com" },
              ].map((item) => (
                <div key={item.label}>
                  <p
                    className="font-sans font-light text-[#B89A6A] tracking-[0.28em] uppercase mb-1.5"
                    style={{ fontSize: "0.58rem" }}
                  >
                    {item.label}
                  </p>
                  <p
                    className="font-sans font-light text-[#F9F6F2]/75"
                    style={{ fontSize: "0.83rem" }}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="flex flex-col items-start py-24 gap-6"
                >
                  <div className="w-16 h-px bg-[#B89A6A]" />
                  <h3
                    className="font-serif font-light text-[#F9F6F2]"
                    style={{ fontSize: "2.4rem" }}
                  >
                    Thank you.
                  </h3>
                  <p
                    className="font-sans font-light text-[#7A7670] leading-relaxed"
                    style={{ fontSize: "0.83rem" }}
                  >
                    A senior advisor will be in touch<br />
                    within one business day.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-10"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {fields.map((field) => (
                    <div key={field.id} className="flex flex-col gap-3">
                      <label
                        htmlFor={field.id}
                        className="font-sans font-light text-[#B89A6A] tracking-[0.28em] uppercase"
                        style={{ fontSize: "0.58rem" }}
                      >
                        {field.label}
                        {!field.required && (
                          <span className="text-[#7A7670] ml-2 normal-case tracking-normal">
                            (optional)
                          </span>
                        )}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        required={field.required}
                        className="w-full bg-transparent border-b border-[#252523] text-[#F9F6F2] font-sans font-light py-3 outline-none focus:border-[#B89A6A] transition-colors duration-400 placeholder-[#3A3A38]"
                        style={{ fontSize: "0.9rem" }}
                      />
                    </div>
                  ))}

                  <div className="flex flex-col gap-3">
                    <label
                      htmlFor="requirements"
                      className="font-sans font-light text-[#B89A6A] tracking-[0.28em] uppercase"
                      style={{ fontSize: "0.58rem" }}
                    >
                      Property Requirements
                    </label>
                    <textarea
                      id="requirements"
                      rows={4}
                      placeholder="Location, budget, key requirements…"
                      className="w-full bg-transparent border-b border-[#252523] text-[#F9F6F2] font-sans font-light py-3 outline-none focus:border-[#B89A6A] transition-colors duration-400 resize-none placeholder-[#3A3A38]"
                      style={{ fontSize: "0.9rem" }}
                    />
                  </div>

                  <div className="flex flex-col gap-4 mt-2">
                    <button
                      type="submit"
                      className="w-full font-sans font-light tracking-[0.28em] uppercase bg-[#B89A6A] text-[#111110] py-4 hover:bg-[#F9F6F2] transition-colors duration-500"
                      style={{ fontSize: "0.7rem" }}
                    >
                      Submit Enquiry
                    </button>
                    <p
                      className="font-sans font-light text-[#7A7670]/50 text-center"
                      style={{ fontSize: "0.58rem", letterSpacing: "0.08em" }}
                    >
                      All communications are handled in strictest confidence
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
