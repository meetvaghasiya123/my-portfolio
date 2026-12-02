"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[10002] h-[3px] w-full origin-left"
      style={{
        scaleX: shouldReduceMotion ? scrollYProgress : scaleX,
        background:
          "linear-gradient(90deg, #258BFF 0%, #60A5FA 50%, #22D3EE 100%)",
      }}
    />
  );
}
