"use client";

// import { motion, useReducedMotion } from "motion/react";
import { motion } from "motion/react";
import { Braces, Code2, Database, Layers3, Network, Zap } from "lucide-react";
import { FaNodeJs, FaReact } from "react-icons/fa";

const technologies = [
  {
    name: "REACT",
    Icon: FaReact,
    color: "#22d3ee",
    position: "top-[12%] left-[13%]",
  },
  {
    name: "NODE.JS",
    Icon: FaNodeJs,
    color: "#4ade80",
    position: "top-[18%] right-[10%]",
  },
  {
    name: "MONGODB",
    Icon: Database,
    color: "#34d399",
    position: "bottom-[19%] left-[10%]",
  },
  {
    name: "NEXT.JS",
    Icon: Layers3,
    color: "#ffffff",
    position: "bottom-[12%] right-[13%]",
  },
];

const particles = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  left: `${8 + ((index * 19) % 84)}%`,
  top: `${8 + ((index * 31) % 84)}%`,
  delay: index * 0.18,
  duration: 2.5 + (index % 4) * 0.7,
}));

export default function HeroScene() {
  // const shouldReduceMotion = useReducedMotion();
  const shouldReduceMotion = false;

  const floatTransition = (duration: number, delay = 0) => ({
    duration: shouldReduceMotion ? 0 : duration,
    delay: shouldReduceMotion ? 0 : delay,
    repeat: shouldReduceMotion ? 0 : Infinity,
    ease: "easeInOut" as const,
  });

  return (
    <div className="relative mx-auto flex h-[390px] w-full max-w-[560px] items-center justify-center overflow-hidden sm:h-[470px] lg:h-[540px]">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1, 1.15, 1],
                  opacity: [0.7, 1, 0.7],
                  x: [0, 12, 0],
                  y: [0, -10, 0],
                }
          }
          transition={floatTransition(7)}
          className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.12] blur-[100px] sm:h-[420px] sm:w-[420px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [0.9, 1.2, 0.9],
                  opacity: [0.4, 0.8, 0.4],
                }
          }
          transition={floatTransition(4.5, 0.5)}
          className="absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.10] blur-[75px]"
        />
      </div>

      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.045)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_75%)]" />

      {/* Main 3D structure */}
      <div className="relative flex h-[330px] w-[330px] items-center justify-center [perspective:1100px] sm:h-[440px] sm:w-[440px]">
        {/* Outer orbital ring */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: 360,
                  y: [0, -7, 0, 7, 0],
                  scale: [1, 1.025, 1],
                }
          }
          transition={{
            rotate: {
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
            scale: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="absolute h-[300px] w-[300px] rounded-full border border-dashed border-blue-400/20 sm:h-[410px] sm:w-[410px]"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_#22d3ee]" />
          <span className="absolute bottom-[18%] right-[8%] h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_14px_#3b82f6]" />
        </motion.div>

        {/* Tilted orbital ring */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: -360,
                  x: [0, 6, 0, -6, 0],
                  y: [0, -5, 0, 5, 0],
                  scale: [1, 1.035, 1],
                }
          }
          transition={{
            rotate: {
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            },
            x: {
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
            scale: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="absolute h-[260px] w-[260px] rounded-full border border-cyan-400/20 sm:h-[350px] sm:w-[350px]"
          style={{
            transform: "rotateX(68deg) rotateY(-12deg)",
          }}
        >
          <span className="absolute left-[12%] top-1/2 h-3 w-3 rounded-full border border-cyan-300 bg-cyan-400/30 shadow-[0_0_20px_#22d3ee]" />
        </motion.div>

        {/* Inner orbital ring */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: 360,
                  scale: [1, 1.04, 1],
                  y: [0, 5, 0, -5, 0],
                }
          }
          transition={{
            rotate: {
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            },
            scale: {
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            },
            y: {
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="absolute h-[205px] w-[205px] rounded-full border border-blue-400/25 sm:h-[275px] sm:w-[275px]"
          style={{
            transform: "rotateY(68deg) rotateX(15deg)",
          }}
        >
          <span className="absolute right-[10%] top-[15%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_#3b82f6]" />
        </motion.div>

        {/* Energy lines */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: -360,
                  x: [0, -5, 0, 5, 0],
                  y: [0, 5, 0, -5, 0],
                }
          }
          transition={{
            rotate: {
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            },
            x: {
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            },
            y: {
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="absolute h-[230px] w-[230px] rounded-full border border-dotted border-white/[0.12] sm:h-[310px] sm:w-[310px]"
          style={{
            transform: "rotateX(75deg)",
          }}
        />

        {/* Central glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [0.85, 1.18, 0.85],
                  opacity: [0.3, 0.75, 0.3],
                  y: [0, -8, 0, 8, 0],
                }
          }
          transition={floatTransition(4)}
          className="absolute h-36 w-36 rounded-full bg-blue-500/30 blur-[55px] sm:h-48 sm:w-48"
        />

        {/* Central geometric reactor */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -12, 0],
                  rotateY: [0, 180, 360],
                  rotateX: [0, 12, 0],
                }
          }
          transition={{
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotateY: {
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            },
            rotateX: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="relative z-10 flex h-36 w-36 items-center justify-center [transform-style:preserve-3d] sm:h-44 sm:w-44"
        >
          {/* Outer rotating square */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    rotate: 360,
                    y: [0, -5, 0, 5, 0],
                    scale: [1, 1.04, 1],
                  }
            }
            transition={{
              rotate: {
                duration: 28,
                repeat: Infinity,
                ease: "linear",
              },
              y: {
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              },
              scale: {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="absolute inset-1 rounded-[30px] border border-blue-400/40 bg-blue-500/[0.04] shadow-[0_0_45px_rgba(37,139,255,0.12)]"
            style={{
              transform: "rotate(45deg)",
            }}
          />

          {/* Second geometric layer */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    rotate: -360,
                    x: [0, 4, 0, -4, 0],
                    scale: [1, 0.96, 1],
                  }
            }
            transition={{
              rotate: {
                duration: 22,
                repeat: Infinity,
                ease: "linear",
              },
              x: {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              },
              scale: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="absolute inset-5 rounded-[24px] border border-cyan-300/30 bg-cyan-400/[0.04]"
            style={{
              transform: "rotate(45deg)",
            }}
          />

          {/* Core glass structure */}
          <div className="absolute inset-[26px] flex items-center justify-center rounded-[24px] border border-blue-300/50 bg-gradient-to-br from-blue-500/30 via-[#101d42] to-cyan-500/20 shadow-[0_0_55px_rgba(37,139,255,0.3),inset_0_0_25px_rgba(59,130,246,0.2)] backdrop-blur-xl sm:inset-[30px]">
            <div className="absolute inset-2 rounded-[18px] border border-white/10" />

            <div className="absolute inset-0 rounded-[24px] bg-gradient-to-tr from-transparent via-blue-400/10 to-white/10" />

            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: [0.65, 1, 0.65],
                      scale: [0.9, 1.12, 0.9],
                      rotate: [0, 8, -8, 0],
                    }
              }
              transition={floatTransition(3)}
              className="relative z-10 text-cyan-300 drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]"
            >
              <Braces size={45} strokeWidth={1.4} />
            </motion.div>
          </div>

          {/* Small floating core nodes */}
          <motion.span
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -7, 0, 7, 0],
                    scale: [1, 1.3, 1],
                  }
            }
            transition={floatTransition(3.5)}
            className="absolute -right-1 top-7 h-3 w-3 rounded-full border border-cyan-200 bg-cyan-400/40 shadow-[0_0_15px_#22d3ee]"
          />

          <motion.span
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    x: [0, -6, 0, 6, 0],
                    scale: [1, 1.3, 1],
                  }
            }
            transition={floatTransition(4)}
            className="absolute -bottom-1 left-8 h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_15px_#3b82f6]"
          />
        </motion.div>

        {/* Floating technology cards */}
        {technologies.map((tech, index) => {
          const Icon = tech.Icon;

          return (
            <motion.div
              key={tech.name}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -16, 0, 12, 0],
                      x: [0, 4, 0, -4, 0],
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.04, 1],
                    }
              }
              transition={floatTransition(3.5 + index * 0.6, index * 0.25)}
              className={`absolute ${tech.position} z-20 flex h-[54px] w-[54px] items-center justify-center rounded-2xl border border-white/10 bg-[#0b1428]/90 shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:h-16 sm:w-16`}
            >
              <Icon
                size={27}
                style={{ color: tech.color }}
                className="drop-shadow-[0_0_10px_currentColor] sm:h-8 sm:w-8"
              />

              <span className="absolute -bottom-5 whitespace-nowrap text-[8px] font-semibold tracking-[0.18em] text-slate-500 sm:text-[9px]">
                {tech.name}
              </span>
            </motion.div>
          );
        })}

        {/* Floating code symbols */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -12, 0, 8, 0],
                  x: [0, 5, 0, -5, 0],
                  rotate: [0, 8, -8, 0],
                }
          }
          transition={floatTransition(4.5)}
          className="absolute left-[3%] top-[39%] flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-[#0b1428]/80 text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.12)] backdrop-blur-xl sm:left-[2%]"
        >
          <Code2 size={19} />
        </motion.div>

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, 12, 0, -8, 0],
                  x: [0, -5, 0, 5, 0],
                  rotate: [0, -8, 8, 0],
                }
          }
          transition={floatTransition(5)}
          className="absolute right-[3%] top-[42%] flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-[#0b1428]/80 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.12)] backdrop-blur-xl sm:right-[2%]"
        >
          <Network size={19} />
        </motion.div>

        {/* Energy particles */}
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -24, 0, 12, 0],
                    x: [0, 5, 0, -5, 0],
                    opacity: [0.15, 0.9, 0.15],
                    scale: [0.6, 1.3, 0.6],
                  }
            }
            transition={floatTransition(particle.duration, particle.delay)}
            className="absolute h-1 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]"
            style={{
              left: particle.left,
              top: particle.top,
            }}
          />
        ))}
      </div>

      {/* Bottom floating status label */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -6, 0, 5, 0],
                opacity: [0.75, 1, 0.75],
                scale: [1, 1.025, 1],
              }
        }
        transition={floatTransition(3.5)}
        className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-blue-400/20 bg-[#0a1222]/80 px-4 py-2 backdrop-blur-xl"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
        </span>

        <span className="whitespace-nowrap text-[9px] font-semibold tracking-[0.2em] text-slate-400">
          <Zap size={11} className="mr-1 inline text-cyan-400" />
          BUILDING DIGITAL EXPERIENCES
        </span>
      </motion.div>
    </div>
  );
}

// "use client";

// import { useReducedMotion } from "motion/react";
// import { motion } from "motion/react";
// import { Braces, Code2, Database, Layers3, Network, Zap } from "lucide-react";
// import { FaNodeJs, FaReact } from "react-icons/fa";

// const technologies = [
//   {
//     name: "REACT",
//     Icon: FaReact,
//     color: "#22d3ee",
//     position: "top-[12%] left-[13%]",
//   },
//   {
//     name: "NODE.JS",
//     Icon: FaNodeJs,
//     color: "#4ade80",
//     position: "top-[18%] right-[10%]",
//   },
//   {
//     name: "MONGODB",
//     Icon: Database,
//     color: "#34d399",
//     position: "bottom-[19%] left-[10%]",
//   },
//   {
//     name: "NEXT.JS",
//     Icon: Layers3,
//     color: "#ffffff",
//     position: "bottom-[12%] right-[13%]",
//   },
// ];

// const particles = Array.from({ length: 16 }, (_, index) => ({
//   id: index,
//   left: `${8 + ((index * 19) % 84)}%`,
//   top: `${8 + ((index * 31) % 84)}%`,
//   delay: index * 0.18,
//   duration: 2.5 + (index % 4) * 0.7,
// }));

// export default function HeroScene() {
//   const shouldReduceMotion = useReducedMotion();

//   const floatTransition = (duration: number, delay = 0) => ({
//     duration: shouldReduceMotion ? 0 : duration,
//     delay: shouldReduceMotion ? 0 : delay,
//     repeat: shouldReduceMotion ? 0 : Infinity,
//     ease: "easeInOut" as const,
//   });

//   return (
//     <div className="relative mx-auto flex h-[390px] w-full max-w-[560px] items-center justify-center overflow-hidden sm:h-[470px] lg:h-[540px]">
//       {/* Background atmosphere */}
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.12] blur-[100px] sm:h-[420px] sm:w-[420px]" />

//         <div className="absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.10] blur-[75px]" />
//       </div>

//       {/* Subtle grid */}
//       <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.045)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_75%)]" />

//       {/* Main 3D structure */}
//       <div className="relative flex h-[330px] w-[330px] items-center justify-center [perspective:1100px] sm:h-[440px] sm:w-[440px]">
//         {/* Outer orbital ring */}
//         <motion.div
//           animate={shouldReduceMotion ? undefined : { rotate: 360 }}
//           transition={{
//             duration: 35,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute h-[300px] w-[300px] rounded-full border border-dashed border-blue-400/20 sm:h-[410px] sm:w-[410px]"
//         >
//           <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_#22d3ee]" />
//           <span className="absolute bottom-[18%] right-[8%] h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_14px_#3b82f6]" />
//         </motion.div>

//         {/* Tilted orbital ring */}
//         <motion.div
//           animate={shouldReduceMotion ? undefined : { rotate: -360 }}
//           transition={{
//             duration: 24,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute h-[260px] w-[260px] rounded-full border border-cyan-400/20 sm:h-[350px] sm:w-[350px]"
//           style={{ transform: "rotateX(68deg) rotateY(-12deg)" }}
//         >
//           <span className="absolute left-[12%] top-1/2 h-3 w-3 rounded-full border border-cyan-300 bg-cyan-400/30 shadow-[0_0_20px_#22d3ee]" />
//         </motion.div>

//         {/* Inner orbital ring */}
//         <motion.div
//           animate={shouldReduceMotion ? undefined : { rotate: 360 }}
//           transition={{
//             duration: 18,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute h-[205px] w-[205px] rounded-full border border-blue-400/25 sm:h-[275px] sm:w-[275px]"
//           style={{ transform: "rotateY(68deg) rotateX(15deg)" }}
//         >
//           <span className="absolute right-[10%] top-[15%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_#3b82f6]" />
//         </motion.div>

//         {/* Energy lines */}
//         <motion.div
//           animate={shouldReduceMotion ? undefined : { rotate: -360 }}
//           transition={{
//             duration: 40,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute h-[230px] w-[230px] rounded-full border border-dotted border-white/[0.12] sm:h-[310px] sm:w-[310px]"
//           style={{ transform: "rotateX(75deg)" }}
//         />

//         {/* Central glow */}
//         <motion.div
//           animate={
//             shouldReduceMotion
//               ? undefined
//               : {
//                   scale: [0.9, 1.15, 0.9],
//                   opacity: [0.35, 0.7, 0.35],
//                 }
//           }
//           transition={floatTransition(4)}
//           className="absolute h-36 w-36 rounded-full bg-blue-500/30 blur-[55px] sm:h-48 sm:w-48"
//         />

//         {/* Central geometric reactor */}
//         <motion.div
//           animate={
//             shouldReduceMotion
//               ? undefined
//               : {
//                   y: [0, -10, 0],
//                   rotateY: [0, 12, 0, -12, 0],
//                   rotateX: [0, 8, 0, -8, 0],
//                 }
//           }
//           transition={floatTransition(7)}
//           className="relative z-10 flex h-36 w-36 items-center justify-center [transform-style:preserve-3d] sm:h-44 sm:w-44"
//         >
//           {/* Outer rotating square */}
//           <motion.div
//             animate={shouldReduceMotion ? undefined : { rotate: 360 }}
//             transition={{
//               duration: 28,
//               repeat: Infinity,
//               ease: "linear",
//             }}
//             className="absolute inset-1 rounded-[30px] border border-blue-400/40 bg-blue-500/[0.04] shadow-[0_0_45px_rgba(37,139,255,0.12)]"
//             style={{ transform: "rotate(45deg)" }}
//           />

//           {/* Second geometric layer */}
//           <motion.div
//             animate={shouldReduceMotion ? undefined : { rotate: -360 }}
//             transition={{
//               duration: 22,
//               repeat: Infinity,
//               ease: "linear",
//             }}
//             className="absolute inset-5 rounded-[24px] border border-cyan-300/30 bg-cyan-400/[0.04]"
//             style={{ transform: "rotate(45deg)" }}
//           />

//           {/* Core glass structure */}
//           <div className="absolute inset-[26px] flex items-center justify-center rounded-[24px] border border-blue-300/50 bg-gradient-to-br from-blue-500/30 via-[#101d42] to-cyan-500/20 shadow-[0_0_55px_rgba(37,139,255,0.3),inset_0_0_25px_rgba(59,130,246,0.2)] backdrop-blur-xl sm:inset-[30px]">
//             <div className="absolute inset-2 rounded-[18px] border border-white/10" />

//             <div className="absolute inset-0 rounded-[24px] bg-gradient-to-tr from-transparent via-blue-400/10 to-white/10" />

//             <motion.div
//               animate={
//                 shouldReduceMotion
//                   ? undefined
//                   : {
//                       opacity: [0.65, 1, 0.65],
//                       scale: [0.94, 1.06, 0.94],
//                     }
//               }
//               transition={floatTransition(2.8)}
//               className="relative z-10 text-cyan-300 drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]"
//             >
//               <Braces size={45} strokeWidth={1.4} />
//             </motion.div>
//           </div>

//           {/* Small floating core nodes */}
//           <span className="absolute -right-1 top-7 h-3 w-3 rounded-full border border-cyan-200 bg-cyan-400/40 shadow-[0_0_15px_#22d3ee]" />
//           <span className="absolute -bottom-1 left-8 h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_15px_#3b82f6]" />
//         </motion.div>

//         {/* Floating technology cards */}
//         {technologies.map((tech, index) => {
//           const Icon = tech.Icon;

//           return (
//             <motion.div
//               key={tech.name}
//               animate={
//                 shouldReduceMotion
//                   ? undefined
//                   : {
//                       y: [0, -13, 0],
//                       rotate: [0, 3, -3, 0],
//                     }
//               }
//               transition={floatTransition(3.5 + index * 0.6, index * 0.25)}
//               className={`absolute ${tech.position} z-20 flex h-[54px] w-[54px] items-center justify-center rounded-2xl border border-white/10 bg-[#0b1428]/90 shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:h-16 sm:w-16`}
//             >
//               <Icon
//                 size={27}
//                 style={{ color: tech.color }}
//                 className="drop-shadow-[0_0_10px_currentColor] sm:h-8 sm:w-8"
//               />

//               <span className="absolute -bottom-5 whitespace-nowrap text-[8px] font-semibold tracking-[0.18em] text-slate-500 sm:text-[9px]">
//                 {tech.name}
//               </span>
//             </motion.div>
//           );
//         })}

//         {/* Floating code symbols */}
//         <motion.div
//           animate={
//             shouldReduceMotion
//               ? undefined
//               : { y: [0, -10, 0], rotate: [0, 8, 0] }
//           }
//           transition={floatTransition(4.5)}
//           className="absolute left-[3%] top-[39%] flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-[#0b1428]/80 text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.12)] backdrop-blur-xl sm:left-[2%]"
//         >
//           <Code2 size={19} />
//         </motion.div>

//         <motion.div
//           animate={
//             shouldReduceMotion
//               ? undefined
//               : { y: [0, 12, 0], rotate: [0, -8, 0] }
//           }
//           transition={floatTransition(5)}
//           className="absolute right-[3%] top-[42%] flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-[#0b1428]/80 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.12)] backdrop-blur-xl sm:right-[2%]"
//         >
//           <Network size={19} />
//         </motion.div>

//         {/* Energy particles */}
//         {particles.map((particle) => (
//           <motion.span
//             key={particle.id}
//             animate={
//               shouldReduceMotion
//                 ? undefined
//                 : {
//                     y: [0, -24, 0],
//                     opacity: [0.15, 0.9, 0.15],
//                     scale: [0.6, 1.3, 0.6],
//                   }
//             }
//             transition={floatTransition(particle.duration, particle.delay)}
//             className="absolute h-1 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]"
//             style={{
//               left: particle.left,
//               top: particle.top,
//             }}
//           />
//         ))}
//       </div>

//       {/* Bottom floating status label */}
//       <motion.div
//         animate={
//           shouldReduceMotion
//             ? undefined
//             : { y: [0, -5, 0], opacity: [0.8, 1, 0.8] }
//         }
//         transition={floatTransition(3.5)}
//         className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-blue-400/20 bg-[#0a1222]/80 px-4 py-2 backdrop-blur-xl"
//       >
//         <span className="relative flex h-2 w-2">
//           <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
//           <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
//         </span>

//         <span className="whitespace-nowrap text-[9px] font-semibold tracking-[0.2em] text-slate-400">
//           <Zap size={11} className="mr-1 inline text-cyan-400" />
//           BUILDING DIGITAL EXPERIENCES
//         </span>
//       </motion.div>
//     </div>
//   );
// }

// "use client";

// import { Canvas, useFrame } from "@react-three/fiber";
// import { Float, RoundedBox, Sparkles, Text } from "@react-three/drei";
// import { useRef } from "react";
// import * as THREE from "three";

// const codeLines = [
//   { code: "import React from 'react';", color: "#C084FC" },
//   { code: "import { useState } from 'react';", color: "#60A5FA" },
//   { code: "", color: "#FFFFFF" },
//   { code: "const Developer = () => {", color: "#FBBF24" },
//   { code: "  const [build, setBuild] = useState(true);", color: "#E2E8F0" },
//   { code: "", color: "#FFFFFF" },
//   { code: "  return (", color: "#C084FC" },
//   { code: "    <ModernWebApp />", color: "#34D399" },
//   { code: "  );", color: "#C084FC" },
//   { code: "};", color: "#FBBF24" },
//   { code: "", color: "#FFFFFF" },
//   { code: "export default Developer;", color: "#60A5FA" },
// ];

// const keyboardRows = [
//   { count: 13, z: -0.35 },
//   { count: 13, z: -0.08 },
//   { count: 12, z: 0.19 },
//   { count: 11, z: 0.46 },
// ];

// function RGBKeyboard() {
//   const keysRef = useRef<(THREE.Mesh | null)[]>([]);

//   useFrame((state) => {
//     const time = state.clock.elapsedTime;

//     keysRef.current.forEach((key, index) => {
//       if (!key) return;

//       const material = key.material as THREE.MeshStandardMaterial;

//       const hue = (time * 0.1 + index * 0.018) % 1;

//       material.color.setHSL(hue, 0.85, 0.55);
//       material.emissive.setHSL(hue, 0.95, 0.32);
//       material.emissiveIntensity =
//         1.2 + Math.sin(time * 3 + index * 0.3) * 0.35;
//     });
//   });

//   let keyIndex = 0;

//   return (
//     <group>
//       {keyboardRows.map((row, rowIndex) => {
//         const keys = Array.from({ length: row.count });

//         return keys.map((_, colIndex) => {
//           const index = keyIndex++;

//           return (
//             <mesh
//               key={`${rowIndex}-${colIndex}`}
//               ref={(node) => {
//                 keysRef.current[index] = node;
//               }}
//               position={[
//                 (colIndex - (row.count - 1) / 2) * 0.245,
//                 -0.91,
//                 row.z,
//               ]}
//             >
//               <boxGeometry args={[0.19, 0.055, 0.19]} />
//               <meshStandardMaterial
//                 color="#258BFF"
//                 emissive="#258BFF"
//                 emissiveIntensity={1.3}
//                 metalness={0.3}
//                 roughness={0.35}
//               />
//             </mesh>
//           );
//         });
//       })}

//       {/* RGB light strip */}
//       <mesh position={[0, -0.955, -0.62]}>
//         <boxGeometry args={[3.25, 0.018, 0.045]} />
//         <meshBasicMaterial color="#258BFF" toneMapped={false} />
//       </mesh>
//     </group>
//   );
// }

// function CodeEditor() {
//   return (
//     <group>
//       {/* Screen background */}
//       <mesh position={[0, 0, 0.071]}>
//         <planeGeometry args={[3.38, 2.12]} />
//         <meshBasicMaterial color="#07101E" />
//       </mesh>

//       {/* Top editor toolbar */}
//       <mesh position={[0, 0.95, 0.078]}>
//         <planeGeometry args={[3.35, 0.22]} />
//         <meshBasicMaterial color="#111D30" />
//       </mesh>

//       {/* Window buttons */}
//       {["#F87171", "#FBBF24", "#34D399"].map((color, i) => (
//         <mesh key={color} position={[-1.48 + i * 0.13, 0.95, 0.09]}>
//           <circleGeometry args={[0.035, 20]} />
//           <meshBasicMaterial color={color} />
//         </mesh>
//       ))}

//       <Text
//         position={[-0.92, 0.95, 0.09]}
//         fontSize={0.085}
//         color="#94A3B8"
//         anchorX="left"
//       >
//         developer.tsx
//       </Text>

//       {/* Sidebar */}
//       <mesh position={[-1.38, -0.12, 0.078]}>
//         <planeGeometry args={[0.58, 1.85]} />
//         <meshBasicMaterial color="#0C192B" />
//       </mesh>

//       <Text
//         position={[-1.62, 0.68, 0.09]}
//         fontSize={0.085}
//         color="#60A5FA"
//         anchorX="left"
//       >
//         EXPLORER
//       </Text>

//       <Text
//         position={[-1.61, 0.39, 0.09]}
//         fontSize={0.075}
//         color="#94A3B8"
//         anchorX="left"
//       >
//         src/
//       </Text>

//       <Text
//         position={[-1.53, 0.18, 0.09]}
//         fontSize={0.075}
//         color="#60A5FA"
//         anchorX="left"
//       >
//         app.tsx
//       </Text>

//       <Text
//         position={[-1.53, -0.05, 0.09]}
//         fontSize={0.075}
//         color="#94A3B8"
//         anchorX="left"
//       >
//         api.js
//       </Text>

//       <Text
//         position={[-1.53, -0.28, 0.09]}
//         fontSize={0.075}
//         color="#94A3B8"
//         anchorX="left"
//       >
//         db.js
//       </Text>

//       {/* Line numbers */}
//       {codeLines.map((_, i) => (
//         <Text
//           key={`number-${i}`}
//           position={[-0.96, 0.68 - i * 0.145, 0.09]}
//           fontSize={0.078}
//           color="#52647E"
//           anchorX="left"
//         >
//           {String(i + 1).padStart(2, "0")}
//         </Text>
//       ))}

//       {/* Actual code */}
//       {codeLines.map((line, i) => (
//         <Text
//           key={`code-${i}`}
//           position={[-0.7, 0.68 - i * 0.145, 0.09]}
//           fontSize={0.083}
//           color={line.color}
//           anchorX="left"
//         >
//           {line.code}
//         </Text>
//       ))}

//       {/* Bottom status bar */}
//       <mesh position={[0, -1.02, 0.08]}>
//         <planeGeometry args={[3.35, 0.12]} />
//         <meshBasicMaterial color="#1263C7" />
//       </mesh>

//       <Text
//         position={[-1.55, -1.02, 0.09]}
//         fontSize={0.065}
//         color="#FFFFFF"
//         anchorX="left"
//       >
//         MAIN | JAVASCRIPT | UTF-8
//       </Text>
//     </group>
//   );
// }

// function Laptop() {
//   const laptopRef = useRef<THREE.Group>(null);

//   useFrame((state) => {
//     if (!laptopRef.current) return;

//     const time = state.clock.elapsedTime;

//     laptopRef.current.position.y = -0.05 + Math.sin(time * 0.8) * 0.035;

//     laptopRef.current.rotation.y =
//       Math.sin(time * 0.3) * 0.06 + state.pointer.x * 0.07;

//     laptopRef.current.rotation.x = state.pointer.y * 0.025;
//   });

//   return (
//     <group ref={laptopRef} position={[0, -0.05, 0]}>
//       {/* Laptop base */}
//       <RoundedBox
//         args={[3.8, 0.15, 2.35]}
//         radius={0.09}
//         smoothness={5}
//         position={[0, -1, 0.35]}
//       >
//         <meshStandardMaterial
//           color="#18253A"
//           metalness={0.9}
//           roughness={0.23}
//         />
//       </RoundedBox>

//       {/* Keyboard deck */}
//       <RoundedBox
//         args={[3.55, 0.035, 1.75]}
//         radius={0.06}
//         position={[0, -0.91, 0.22]}
//       >
//         <meshStandardMaterial
//           color="#0B1423"
//           metalness={0.7}
//           roughness={0.35}
//         />
//       </RoundedBox>

//       <RGBKeyboard />

//       {/* Trackpad */}
//       <RoundedBox
//         args={[0.85, 0.018, 0.38]}
//         radius={0.04}
//         position={[0, -0.91, 1.08]}
//       >
//         <meshStandardMaterial
//           color="#263B58"
//           metalness={0.8}
//           roughness={0.25}
//         />
//       </RoundedBox>

//       {/* Screen hinge */}
//       <mesh position={[0, -0.81, -0.78]}>
//         <cylinderGeometry args={[0.07, 0.07, 2.7, 32]} />
//         <meshStandardMaterial color="#40516B" metalness={0.9} />
//       </mesh>

//       {/* Screen frame */}
//       <group position={[0, 0.25, -0.82]}>
//         <RoundedBox args={[3.65, 2.42, 0.13]} radius={0.1} smoothness={5}>
//           <meshStandardMaterial
//             color="#293A54"
//             metalness={0.9}
//             roughness={0.2}
//           />
//         </RoundedBox>

//         <CodeEditor />
//       </group>

//       {/* Laptop logo */}
//       <mesh position={[0, -1.078, 1.535]}>
//         <circleGeometry args={[0.055, 32]} />
//         <meshBasicMaterial color="#60A5FA" />
//       </mesh>
//     </group>
//   );
// }

// function FloatingTech() {
//   const reactRef = useRef<THREE.Group>(null);
//   const nodeRef = useRef<THREE.Group>(null);

//   useFrame((state) => {
//     const time = state.clock.elapsedTime;

//     if (reactRef.current) {
//       reactRef.current.rotation.y = time * 0.3;
//     }

//     if (nodeRef.current) {
//       nodeRef.current.rotation.x = time * 0.3;
//     }
//   });

//   return (
//     <>
//       {/* React inspired floating element */}
//       <Float speed={1.5} floatIntensity={0.5}>
//         <group ref={reactRef} position={[-2.45, 1.25, 0]}>
//           <mesh>
//             <torusGeometry args={[0.34, 0.025, 12, 60]} />
//             <meshBasicMaterial color="#61DAFB" />
//           </mesh>

//           <mesh rotation={[0, 0, Math.PI / 3]}>
//             <torusGeometry args={[0.34, 0.025, 12, 60]} />
//             <meshBasicMaterial color="#61DAFB" />
//           </mesh>

//           <mesh rotation={[0, 0, -Math.PI / 3]}>
//             <torusGeometry args={[0.34, 0.025, 12, 60]} />
//             <meshBasicMaterial color="#61DAFB" />
//           </mesh>

//           <mesh>
//             <sphereGeometry args={[0.07, 16, 16]} />
//             <meshBasicMaterial color="#61DAFB" />
//           </mesh>
//         </group>
//       </Float>

//       {/* Node.js inspired floating element */}
//       <Float speed={1.8} floatIntensity={0.7}>
//         <group ref={nodeRef} position={[2.4, 1.1, -0.2]}>
//           <mesh>
//             <icosahedronGeometry args={[0.38, 0]} />
//             <meshStandardMaterial
//               color="#43853D"
//               wireframe
//               emissive="#43853D"
//               emissiveIntensity={0.6}
//             />
//           </mesh>

//           <Text
//             position={[0, 0, 0.4]}
//             fontSize={0.19}
//             color="#8CC84B"
//             anchorX="center"
//           >
//             JS
//           </Text>
//         </group>
//       </Float>

//       {/* Database-inspired element */}
//       <Float speed={1.4} floatIntensity={0.6}>
//         <group position={[-2.35, -1.05, 0]}>
//           <mesh>
//             <cylinderGeometry args={[0.22, 0.22, 0.36, 32]} />
//             <meshStandardMaterial
//               color="#47A248"
//               metalness={0.6}
//               roughness={0.25}
//               emissive="#246B2B"
//               emissiveIntensity={0.5}
//             />
//           </mesh>
//           <mesh position={[0, 0.19, 0]}>
//             <cylinderGeometry args={[0.22, 0.22, 0.04, 32]} />
//             <meshStandardMaterial color="#65C466" />
//           </mesh>
//         </group>
//       </Float>

//       {/* Floating code symbol */}
//       <Float speed={2} floatIntensity={0.8}>
//         <Text
//           position={[2.35, -1.1, 0.2]}
//           fontSize={0.48}
//           color="#60A5FA"
//           anchorX="center"
//         >
//           {"</>"}
//         </Text>
//       </Float>
//     </>
//   );
// }

// function Scene() {
//   return (
//     <>
//       <ambientLight intensity={1.1} />

//       <pointLight position={[0, 3, 4]} intensity={45} color="#258BFF" />

//       <pointLight position={[-4, 1, 2]} intensity={25} color="#7C3AED" />

//       <pointLight position={[4, -2, 1]} intensity={20} color="#06B6D4" />

//       <Laptop />
//       <FloatingTech />

//       <Sparkles
//         count={90}
//         scale={8}
//         size={2}
//         speed={0.35}
//         color="#60A5FA"
//         opacity={0.65}
//       />
//     </>
//   );
// }

// export default function HeroScene() {
//   return (
//     <div className="relative h-[380px] w-full sm:h-[480px] lg:h-[580px]">
//       {/* Background glow */}
//       <div className="absolute inset-[15%] rounded-full bg-primary/20 blur-[100px]" />

//       <Canvas
//         camera={{ position: [0, 1.0, 7.5], fov: 43 }}
//         dpr={[1, 1.5]}
//         gl={{ alpha: true, antialias: true }}
//       >
//         <Scene />
//       </Canvas>
//     </div>
//   );
// }

// "use client";

// import { Canvas, useFrame } from "@react-three/fiber";
// import { Float, RoundedBox, Sparkles } from "@react-three/drei";
// import { useRef } from "react";
// import type { Group, Mesh } from "three";

// function Laptop() {
//   const laptopRef = useRef<Group>(null);

//   useFrame((state) => {
//     if (!laptopRef.current) return;

//     laptopRef.current.rotation.y =
//       Math.sin(state.clock.elapsedTime * 0.3) * 0.12;

//     laptopRef.current.rotation.x =
//       Math.sin(state.clock.elapsedTime * 0.2) * 0.025;
//   });

//   return (
//     <group ref={laptopRef} position={[0, -0.15, 0]}>
//       {/* Laptop base */}
//       <RoundedBox
//         args={[3.5, 0.12, 2.25]}
//         radius={0.08}
//         smoothness={4}
//         position={[0, -0.9, 0.35]}
//       >
//         <meshStandardMaterial
//           color="#17243A"
//           metalness={0.85}
//           roughness={0.25}
//         />
//       </RoundedBox>

//       {/* Keyboard surface */}
//       <RoundedBox
//         args={[2.9, 0.025, 1.35]}
//         radius={0.04}
//         position={[0, -0.825, 0.42]}
//       >
//         <meshStandardMaterial color="#080F1D" />
//       </RoundedBox>

//       {/* Keyboard keys */}
//       {Array.from({ length: 4 }).map((_, row) =>
//         Array.from({ length: 10 }).map((_, col) => (
//           <mesh
//             key={`${row}-${col}`}
//             position={[-1.22 + col * 0.27, -0.795, -0.05 + row * 0.25]}
//           >
//             <boxGeometry args={[0.19, 0.025, 0.16]} />
//             <meshStandardMaterial color="#263B58" roughness={0.4} />
//           </mesh>
//         )),
//       )}

//       {/* Trackpad */}
//       <RoundedBox
//         args={[0.75, 0.018, 0.42]}
//         radius={0.04}
//         position={[0, -0.79, 1.05]}
//       >
//         <meshStandardMaterial color="#30435F" metalness={0.5} />
//       </RoundedBox>

//       {/* Laptop screen frame */}
//       <group position={[0, -0.05, -0.78]} rotation={[-0.12, 0, 0]}>
//         <RoundedBox args={[3.35, 2.15, 0.12]} radius={0.1} smoothness={4}>
//           <meshStandardMaterial
//             color="#263750"
//             metalness={0.8}
//             roughness={0.2}
//           />
//         </RoundedBox>

//         {/* Screen */}
//         <mesh position={[0, 0, 0.067]}>
//           <planeGeometry args={[3.12, 1.92]} />
//           <meshBasicMaterial color="#07101E" />
//         </mesh>

//         {/* Editor top bar */}
//         <mesh position={[0, 0.79, 0.075]}>
//           <planeGeometry args={[3.05, 0.22]} />
//           <meshBasicMaterial color="#111F35" />
//         </mesh>

//         {/* Editor sidebar */}
//         <mesh position={[-1.32, -0.05, 0.078]}>
//           <planeGeometry args={[0.42, 1.55]} />
//           <meshBasicMaterial color="#0D1A2C" />
//         </mesh>

//         {/* Code lines */}
//         {Array.from({ length: 9 }).map((_, i) => (
//           <mesh
//             key={i}
//             position={[-0.88 + (i % 3) * 0.12, 0.55 - i * 0.145, 0.085]}
//           >
//             <planeGeometry args={[0.65 + ((i * 7) % 5) * 0.12, 0.035]} />
//             <meshBasicMaterial
//               color={
//                 i % 3 === 0 ? "#258BFF" : i % 3 === 1 ? "#60A5FA" : "#64748B"
//               }
//             />
//           </mesh>
//         ))}

//         {/* Editor right-side code lines */}
//         {Array.from({ length: 6 }).map((_, i) => (
//           <mesh
//             key={`right-${i}`}
//             position={[0.55 + (i % 2) * 0.12, 0.48 - i * 0.16, 0.085]}
//           >
//             <planeGeometry args={[0.7, 0.035]} />
//             <meshBasicMaterial color={i % 2 === 0 ? "#3B82F6" : "#475569"} />
//           </mesh>
//         ))}
//       </group>
//     </group>
//   );
// }

// function FloatingElements() {
//   const leftRef = useRef<Mesh>(null);
//   const rightRef = useRef<Mesh>(null);

//   useFrame((state) => {
//     const time = state.clock.elapsedTime;

//     if (leftRef.current) {
//       leftRef.current.rotation.x = time * 0.35;
//       leftRef.current.rotation.y = time * 0.5;
//     }

//     if (rightRef.current) {
//       rightRef.current.rotation.y = time * 0.4;
//       rightRef.current.rotation.z = time * 0.3;
//     }
//   });

//   return (
//     <>
//       {/* Left floating technology element */}
//       <Float speed={1.5} floatIntensity={0.8}>
//         <mesh ref={leftRef} position={[-2.3, 1.1, 0]}>
//           <icosahedronGeometry args={[0.38, 1]} />
//           <meshStandardMaterial
//             color="#258BFF"
//             metalness={0.7}
//             roughness={0.2}
//             emissive="#1263C7"
//             emissiveIntensity={0.6}
//             wireframe
//           />
//         </mesh>
//       </Float>

//       {/* Right floating technology element */}
//       <Float speed={1.8} floatIntensity={1}>
//         <mesh ref={rightRef} position={[2.2, 0.7, -0.3]}>
//           <octahedronGeometry args={[0.4, 0]} />
//           <meshStandardMaterial
//             color="#60A5FA"
//             metalness={0.8}
//             roughness={0.2}
//             emissive="#258BFF"
//             emissiveIntensity={0.8}
//           />
//         </mesh>
//       </Float>

//       {/* Small floating elements */}
//       <Float speed={2} floatIntensity={0.7}>
//         <mesh position={[-2, -1, 0.5]}>
//           <torusGeometry args={[0.23, 0.045, 12, 32]} />
//           <meshStandardMaterial
//             color="#60A5FA"
//             metalness={0.7}
//             emissive="#1263C7"
//           />
//         </mesh>
//       </Float>

//       <Float speed={1.7} floatIntensity={0.9}>
//         <mesh position={[2.2, -1.1, 0]}>
//           <icosahedronGeometry args={[0.22, 1]} />
//           <meshStandardMaterial
//             color="#258BFF"
//             metalness={0.8}
//             roughness={0.2}
//           />
//         </mesh>
//       </Float>
//     </>
//   );
// }

// function Scene() {
//   return (
//     <>
//       <ambientLight intensity={1.2} />

//       <pointLight position={[3, 4, 4]} intensity={35} color="#258BFF" />

//       <pointLight position={[-4, 2, -3]} intensity={20} color="#164A9A" />

//       <Laptop />
//       <FloatingElements />

//       <Sparkles
//         count={65}
//         scale={7}
//         size={2}
//         speed={0.3}
//         color="#60A5FA"
//         opacity={0.7}
//       />
//     </>
//   );
// }

// export default function HeroScene() {
//   return (
//     <div className="relative h-[340px] w-full sm:h-[450px] lg:h-[560px]">
//       <div className="absolute inset-[15%] rounded-full bg-primary/15 blur-[90px]" />

//       <Canvas
//         camera={{ position: [0, 1.1, 7], fov: 42 }}
//         dpr={[1, 1.5]}
//         gl={{ alpha: true, antialias: true }}
//       >
//         <Scene />
//       </Canvas>
//     </div>
//   );
// }

// "use client";

// import { Canvas, useFrame } from "@react-three/fiber";
// import { Float, MeshDistortMaterial, Stars, Torus } from "@react-three/drei";
// import { useRef } from "react";
// import type { Mesh } from "three";

// function FloatingCore() {
//   const coreRef = useRef<Mesh>(null);

//   useFrame((state, delta) => {
//     if (!coreRef.current) return;

//     coreRef.current.rotation.y += delta * 0.12;
//     coreRef.current.rotation.x += delta * 0.06;

//     coreRef.current.position.x = state.pointer.x * 0.12;

//     coreRef.current.position.y = state.pointer.y * 0.12;
//   });

//   return (
//     <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.7}>
//       <mesh ref={coreRef}>
//         <icosahedronGeometry args={[1.25, 5]} />

//         <MeshDistortMaterial
//           color="#258BFF"
//           roughness={0.15}
//           metalness={0.7}
//           distort={0.35}
//           speed={2}
//         />
//       </mesh>
//     </Float>
//   );
// }

// function OrbitRings() {
//   const ringRef = useRef<Mesh>(null);

//   useFrame((_, delta) => {
//     if (!ringRef.current) return;

//     ringRef.current.rotation.x += delta * 0.12;
//     ringRef.current.rotation.z += delta * 0.16;
//   });

//   return (
//     <mesh ref={ringRef} rotation={[1.1, 0.3, 0]}>
//       <torusGeometry args={[1.8, 0.012, 16, 120]} />

//       <meshStandardMaterial
//         color="#60A5FA"
//         emissive="#1263C7"
//         emissiveIntensity={1.5}
//         metalness={0.8}
//         roughness={0.2}
//       />
//     </mesh>
//   );
// }

// function SecondaryRing() {
//   return (
//     <Torus args={[2.1, 0.007, 12, 120]} rotation={[0.8, 0.5, 0.7]}>
//       <meshBasicMaterial color="#258BFF" transparent opacity={0.35} />
//     </Torus>
//   );
// }

// function Scene() {
//   return (
//     <>
//       <ambientLight intensity={0.7} />

//       <pointLight position={[4, 4, 4]} intensity={35} color="#258BFF" />

//       <pointLight position={[-4, -3, -2]} intensity={15} color="#164A9A" />

//       <Stars
//         radius={40}
//         depth={30}
//         count={1000}
//         factor={2}
//         saturation={0.5}
//         fade
//         speed={0.5}
//       />

//       <FloatingCore />
//       <OrbitRings />
//       <SecondaryRing />
//     </>
//   );
// }

// export default function HeroScene() {
//   return (
//     <div
//       className="relative h-[340px] w-full sm:h-[450px] lg:h-[560px]"
//       aria-hidden="true"
//     >
//       <div className="absolute inset-[15%] rounded-full bg-primary/15 blur-[80px]" />

//       <Canvas
//         camera={{ position: [0, 0, 6], fov: 45 }}
//         dpr={[1, 1.5]}
//         gl={{ alpha: true, antialias: true }}
//       >
//         <Scene />
//       </Canvas>
//     </div>
//   );
// }
