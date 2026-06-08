"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const EASE = [0.22, 1, 0.36, 1] as const;

const properties = [
  {
    id: 1,
    name: "One Hyde Park — Penthouse Residence",
    location: "Knightsbridge, London",
    price: "£28,500,000",
    tag: "Prime London",
    details: "5 Beds · 7,200 sq ft · Full Floor",
    desc: "A breathtaking lateral apartment in the world's most coveted address, with panoramic views across Hyde Park.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=85",
    featured: true,
  },
  {
    id: 2,
    name: "Ashwood Manor",
    location: "Gloucestershire, Cotswolds",
    price: "£15,750,000",
    tag: "Country Estate",
    details: "12 Beds · 18,500 sq ft · 340 acres",
    desc: "A magnificent Grade I listed Georgian manor set within 340 acres of private parkland.",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=85",
    featured: false,
  },
  {
    id: 3,
    name: "Villa Belvedere",
    location: "Saint-Jean-Cap-Ferrat, Côte d'Azur",
    price: "€42,000,000",
    tag: "Riviera",
    details: "8 Beds · 12,000 sq ft · Private Pool",
    desc: "An incomparable Belle Époque villa commanding panoramic views over the Mediterranean.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85",
    featured: false,
  },
];

function PropertyCard({
  property,
  index,
  isInView,
}: {
  property: (typeof properties)[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.1 + index * 0.14, ease: EASE }}
      className="group cursor-pointer overflow-hidden"
    >
      <div className="relative overflow-hidden" style={{ height: property.featured ? "68vh" : "320px" }}>
        <Image
          src={property.image}
          alt={property.name}
          fill
          sizes={
            property.featured
              ? "(max-width: 768px) 100vw, 66vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover ease-out group-hover:scale-105"
          style={{ transitionProperty: "transform", transitionDuration: "2200ms" }}
          priority={property.featured}
        />

        {/* Gradient veil */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111110]/75 via-[#111110]/10 to-transparent" />

        {/* Tag */}
        <div className="absolute top-7 left-7">
          <span
            className="font-sans font-light bg-[#B89A6A]/90 text-[#F9F6F2] tracking-[0.28em] uppercase px-4 py-2"
            style={{ fontSize: "0.58rem" }}
          >
            {property.tag}
          </span>
        </div>

        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p
              className="font-sans font-light text-[#B89A6A] tracking-[0.2em] uppercase mb-2"
              style={{ fontSize: "0.6rem" }}
            >
              {property.location}
            </p>
            <h3
              className="font-serif font-light text-[#F9F6F2] leading-tight"
              style={{
                fontSize: property.featured
                  ? "clamp(1.4rem, 2.8vw, 2.8rem)"
                  : "1.4rem",
              }}
            >
              {property.name}
            </h3>
          </div>
          <div className="text-left md:text-right shrink-0">
            <p
              className="font-sans font-light text-[#F9F6F2]/55 tracking-[0.18em] uppercase mb-1"
              style={{ fontSize: "0.58rem" }}
            >
              Guide Price
            </p>
            <p
              className="font-serif font-light text-[#F9F6F2]"
              style={{
                fontSize: property.featured ? "clamp(1.5rem, 2.5vw, 2.5rem)" : "1.5rem",
              }}
            >
              {property.price}
            </p>
            <p
              className="font-sans font-light text-[#F9F6F2]/45 tracking-[0.12em] mt-0.5"
              style={{ fontSize: "0.58rem" }}
            >
              {property.details}
            </p>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="bg-[#111110] px-8 md:px-10 py-4 flex items-center justify-between">
        <p
          className="font-sans font-light text-[#F9F6F2]/38 max-w-sm truncate"
          style={{ fontSize: "0.62rem", letterSpacing: "0.08em" }}
        >
          {property.desc}
        </p>
        <span
          className="font-sans font-light text-[#B89A6A] tracking-[0.2em] uppercase whitespace-nowrap ml-6 group-hover:tracking-[0.32em] transition-all duration-500"
          style={{ fontSize: "0.62rem" }}
        >
          View Estate →
        </span>
      </div>
    </motion.article>
  );
}

export function Properties() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const featured = properties.find((p) => p.featured)!;
  const secondary = properties.filter((p) => !p.featured);

  return (
    <section id="properties" ref={ref} className="bg-[#F9F6F2] py-32 md:py-44">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div>
            <div className="flex items-center gap-4 mb-7">
              <span className="w-8 h-px bg-[#B89A6A]" />
              <span
                className="font-sans font-light text-[#B89A6A] tracking-[0.35em] uppercase"
                style={{ fontSize: "0.6rem" }}
              >
                Curated Collection
              </span>
            </div>
            <h2
              className="font-serif font-light text-[#111110] leading-[0.9]"
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 5.5rem)" }}
            >
              Properties of<br />
              <em>Distinction</em>
            </h2>
          </div>
          <div className="md:text-right max-w-xs">
            <p
              className="font-sans font-light text-[#7A7670] leading-relaxed"
              style={{ fontSize: "0.83rem" }}
            >
              A carefully selected portfolio of the world's most exceptional
              homes, presented exclusively through our private office.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-sans font-light text-[#111110] mt-5 hover:text-[#B89A6A] transition-colors duration-300 group"
              style={{ fontSize: "0.65rem", letterSpacing: "0.22em" }}
            >
              VIEW ALL 47 PROPERTIES
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </div>
        </motion.div>

        {/* Featured property */}
        <div className="mb-3">
          <PropertyCard property={featured} index={0} isInView={isInView} />
        </div>

        {/* Two secondary properties */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {secondary.map((prop, i) => (
            <PropertyCard key={prop.id} property={prop} index={i + 1} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
