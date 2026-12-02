"use client";

import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";

export type CinematicTransitionVariant =
  | "portal"
  | "energy"
  | "digital"
  | "holographic";

interface CinematicTransitionProps {
  isActive: boolean;
  variant?: CinematicTransitionVariant;
}

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${10 + ((index * 37) % 80)}%`,
  top: `${10 + ((index * 23) % 80)}%`,
  delay: index * 0.045,
}));

const variants = {
  portal: {
    background: "#050b18",
    glow: "bg-blue-600/30",
    outerRing: "border-cyan-300/70",
    outerShadow:
      "shadow-[0_0_35px_rgba(34,211,238,0.7),inset_0_0_35px_rgba(34,211,238,0.3)]",
    secondRing: "border-blue-400/80",
    secondShadow:
      "shadow-[0_0_50px_rgba(59,130,246,0.7),inset_0_0_30px_rgba(59,130,246,0.3)]",
    innerRing: "border-cyan-200",
    innerShadow: "shadow-[0_0_50px_#22d3ee]",
    coreBorder: "border-cyan-200/80",
    coreBackground: "from-blue-500/50 via-[#10234a] to-cyan-400/40",
    coreShadow: "shadow-[0_0_80px_rgba(34,211,238,0.9)]",
    particle: "bg-cyan-300 shadow-[0_0_15px_#22d3ee]",
    text: "text-cyan-300",
    coreText: "text-cyan-100",
  },

  energy: {
    background: "#050b18",
    glow: "bg-cyan-500/30",
    outerRing: "border-sky-300/70",
    outerShadow:
      "shadow-[0_0_45px_rgba(56,189,248,0.7),inset_0_0_35px_rgba(56,189,248,0.3)]",
    secondRing: "border-cyan-400/80",
    secondShadow:
      "shadow-[0_0_50px_rgba(34,211,238,0.7),inset_0_0_30px_rgba(34,211,238,0.3)]",
    innerRing: "border-sky-200",
    innerShadow: "shadow-[0_0_50px_#38bdf8]",
    coreBorder: "border-sky-200/80",
    coreBackground: "from-sky-500/50 via-[#10234a] to-cyan-400/40",
    coreShadow: "shadow-[0_0_80px_rgba(56,189,248,0.9)]",
    particle: "bg-sky-300 shadow-[0_0_15px_#38bdf8]",
    text: "text-sky-300",
    coreText: "text-sky-100",
  },

  digital: {
    background: "#050b18",
    glow: "bg-indigo-600/30",
    outerRing: "border-blue-300/70",
    outerShadow:
      "shadow-[0_0_45px_rgba(96,165,250,0.7),inset_0_0_35px_rgba(96,165,250,0.3)]",
    secondRing: "border-indigo-400/80",
    secondShadow:
      "shadow-[0_0_50px_rgba(129,140,248,0.7),inset_0_0_30px_rgba(129,140,248,0.3)]",
    innerRing: "border-blue-200",
    innerShadow: "shadow-[0_0_50px_#60a5fa]",
    coreBorder: "border-blue-200/80",
    coreBackground: "from-indigo-500/50 via-[#10234a] to-blue-400/40",
    coreShadow: "shadow-[0_0_80px_rgba(96,165,250,0.9)]",
    particle: "bg-blue-300 shadow-[0_0_15px_#60a5fa]",
    text: "text-blue-300",
    coreText: "text-blue-100",
  },

  holographic: {
    background: "#080617",
    glow: "bg-violet-600/30",
    outerRing: "border-violet-300/70",
    outerShadow:
      "shadow-[0_0_45px_rgba(167,139,250,0.7),inset_0_0_35px_rgba(167,139,250,0.3)]",
    secondRing: "border-fuchsia-400/80",
    secondShadow:
      "shadow-[0_0_50px_rgba(217,70,239,0.7),inset_0_0_30px_rgba(217,70,239,0.3)]",
    innerRing: "border-violet-200",
    innerShadow: "shadow-[0_0_50px_#a78bfa]",
    coreBorder: "border-violet-200/80",
    coreBackground: "from-violet-500/50 via-[#21133d] to-fuchsia-400/40",
    coreShadow: "shadow-[0_0_80px_rgba(167,139,250,0.9)]",
    particle: "bg-violet-300 shadow-[0_0_15px_#a78bfa]",
    text: "text-violet-300",
    coreText: "text-violet-100",
  },
};

export default function CinematicTransition({
  isActive,
  variant = "portal",
}: CinematicTransitionProps) {
  const theme = variants[variant];

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isActive && (
        <motion.div
          key={`cinematic-${variant}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-[9999] flex h-[100dvh] min-h-[100svh] w-screen items-center justify-center overflow-hidden"
          style={{ backgroundColor: theme.background }}
          aria-hidden="true"
        >
          {/* Ambient portal glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{
              opacity: [0, 0.9, 0.6],
              scale: [0.2, 1.2, 2.8],
            }}
            transition={{
              duration: 1.9,
              ease: "easeInOut",
            }}
            className={`absolute h-[40vw] w-[40vw] rounded-full blur-[100px] ${theme.glow}`}
          />

          {/* Outer 3D portal ring */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.05,
              rotateX: 70,
              rotateZ: -90,
            }}
            animate={{
              opacity: [0, 1, 0.8],
              scale: [0.05, 0.85, 3.8],
              rotateX: [70, 0, 35],
              rotateZ: [-90, 180, 360],
            }}
            transition={{
              duration: 1.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformStyle: "preserve-3d" }}
            className={`absolute h-[min(52vw,52vh)] w-[min(52vw,52vh)] rounded-full border-2 sm:h-[min(65vw,65vh)] sm:w-[min(65vw,65vh)] ${theme.outerRing} ${theme.outerShadow}`}
          />

          {/* Second portal ring */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.05,
              rotateY: 80,
              rotateZ: 90,
            }}
            animate={{
              opacity: [0, 0.9, 0.5],
              scale: [0.05, 0.65, 2.7],
              rotateY: [80, 0, 360],
              rotateZ: [90, -180, -360],
            }}
            transition={{
              duration: 1.9,
              ease: "easeInOut",
            }}
            style={{ transformStyle: "preserve-3d" }}
            className={`absolute h-[min(40vw,40vh)] w-[min(40vw,40vh)] rounded-full border sm:h-[min(48vw,48vh)] sm:w-[min(48vw,48vh)] ${theme.secondRing} ${theme.secondShadow}`}
          />

          {/* Inner energy ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.1, rotate: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.1, 1, 2.2],
              rotate: [0, 360],
            }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
            }}
            className={`absolute h-28 w-28 rounded-full border-[3px] sm:h-36 sm:w-36 ${theme.innerRing} ${theme.innerShadow}`}
          />

          {/* Central energy core */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0,
              rotateX: 0,
              rotateY: 0,
            }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0, 1, 1.4, 2.5],
              rotateX: [0, 180, 360],
              rotateY: [0, 180, 360],
            }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
            }}
            style={{ transformStyle: "preserve-3d" }}
            className={`relative flex h-20 w-20 items-center justify-center rounded-[28px] border bg-gradient-to-br backdrop-blur-xl sm:h-24 sm:w-24 ${theme.coreBorder} ${theme.coreBackground} ${theme.coreShadow}`}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-2 rounded-[22px] border border-white/30"
            />

            <span
              className={`text-3xl font-light drop-shadow-[0_0_15px_currentColor] ${theme.coreText}`}
            >
              {"</>"}
            </span>
          </motion.div>

          {/* Flying energy particles */}
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              initial={{
                opacity: 0,
                scale: 0,
                x: 0,
                y: 0,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.8, 0],
                x: [0, (Number(particle.left.replace("%", "")) - 50) * 8],
                y: [0, (Number(particle.top.replace("%", "")) - 50) * 8],
              }}
              transition={{
                duration: 1.5,
                delay: particle.delay,
                ease: "easeOut",
              }}
              style={{
                left: particle.left,
                top: particle.top,
              }}
              className={`absolute h-1.5 w-1.5 rounded-full ${theme.particle}`}
            />
          ))}

          {/* Transition text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: [20, 0, 0, -15],
            }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
            }}
            className="absolute bottom-[calc(12%+env(safe-area-inset-bottom))] flex flex-col items-center gap-2 sm:bottom-[18%]"
          >
            <span
              className={`text-[10px] font-semibold tracking-[0.4em] sm:text-xs ${theme.text}`}
            >
              ENTERING THE EXPERIENCE
            </span>

            <span
              className={`h-px w-24 bg-gradient-to-r from-transparent via-current to-transparent ${theme.text}`}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
