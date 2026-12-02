"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, {
    stiffness: 500,
    damping: 35,
    mass: 0.5,
  });

  const springY = useSpring(mouseY, {
    stiffness: 500,
    damping: 35,
    mass: 0.5,
  });

  // Detect devices that support precise hover interactions.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const updateDevice = () => {
      setIsDesktop(mediaQuery.matches);
    };

    updateDevice();

    mediaQuery.addEventListener("change", updateDevice);

    return () => {
      mediaQuery.removeEventListener("change", updateDevice);
    };
  }, []);

  // Track mouse interactions only on supported desktop devices.
  useEffect(() => {
    if (!isDesktop || shouldReduceMotion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsVisible(false);
      setIsHovering(false);
      setIsClicking(false);
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      setIsVisible(true);

      const target = event.target;

      if (!(target instanceof Element)) {
        setIsHovering(false);
        return;
      }

      setIsHovering(
        Boolean(
          target.closest(
            "a, button, input, textarea, select, [role='button'], [data-cursor='hover']",
          ),
        ),
      );
    };

    const handleMouseDown = () => {
      setIsClicking(true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
      setIsClicking(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);

      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isDesktop, shouldReduceMotion, mouseX, mouseY]);

  // Use the native cursor on touch devices and for reduced-motion users.
  if (!isDesktop || shouldReduceMotion) {
    return null;
  }

  return (
    <>
      <style jsx global>{`
        @media (hover: hover) and (pointer: fine) {
          html,
          body,
          a,
          button,
          input,
          textarea,
          select {
            cursor: none !important;
          }
        }
      `}</style>

      {/* Outer cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[10000] hidden md:block"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 0.75 : isHovering ? 1.55 : 1,
        }}
        transition={{
          opacity: { duration: 0.2 },
          scale: { duration: 0.25, ease: "easeOut" },
        }}
      >
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 ${
            isHovering
              ? "border-cyan-300/80 bg-blue-400/10 shadow-[0_0_25px_rgba(34,211,238,0.2)]"
              : "border-blue-400/50 bg-blue-400/[0.04]"
          }`}
        >
          <motion.div
            animate={{
              scale: isHovering ? 0.45 : 0.2,
              opacity: isHovering ? 0.8 : 0.4,
            }}
            className="h-full w-full rounded-full bg-blue-400/20"
          />
        </div>
      </motion.div>

      {/* Inner cursor dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[10001] hidden md:block"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 1.8 : isHovering ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      >
        <div className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
      </motion.div>
    </>
  );
}
