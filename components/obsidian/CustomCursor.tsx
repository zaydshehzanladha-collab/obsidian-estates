"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 600, damping: 32 });
  const dotY = useSpring(mouseY, { stiffness: 600, damping: 32 });
  const ringX = useSpring(mouseX, { stiffness: 90, damping: 22 });
  const ringY = useSpring(mouseY, { stiffness: 90, damping: 22 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <div className="hidden md:block pointer-events-none">
      <motion.div
        className="fixed z-[9999] w-1.5 h-1.5 rounded-full bg-[#B89A6A]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      <motion.div
        className="fixed z-[9999] w-9 h-9 rounded-full border border-[#111110]/20"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </div>
  );
}
