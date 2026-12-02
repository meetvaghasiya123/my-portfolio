"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code2, Cpu, Database, Layers3, Terminal, Zap } from "lucide-react";
import { FaReact, FaNodeJs } from "react-icons/fa";

const loadingMessages = [
  "Initializing developer environment...",
  "Loading application modules...",
  "Preparing interactive experience...",
  "Establishing visual systems...",
  "Almost ready...",
];

const technologies = [
  { name: "REACT", icon: FaReact, className: "text-cyan-400" },
  { name: "NODE", icon: FaNodeJs, className: "text-green-400" },
  { name: "MONGO", icon: Database, className: "text-emerald-400" },
  { name: "NEXT", icon: Layers3, className: "text-white" },
];

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const duration = 2600;
    const startTime = Date.now();

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const nextProgress = Math.min(
        Math.round((elapsed / duration) * 100),
        100,
      );

      setProgress(nextProgress);

      if (nextProgress >= 100) {
        window.clearInterval(interval);

        window.setTimeout(() => {
          setIsComplete(true);
        }, 500);
      }
    }, 30);

    return () => window.clearInterval(interval);
  }, []);

  const messageIndex = Math.min(
    Math.floor(progress / 20),
    loadingMessages.length - 1,
  );

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(12px)",
          }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#050914] text-white"
        >
          {/* Background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.055)_1px,transparent_1px)] bg-[size:55px_55px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />

          {/* Ambient lighting */}
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.10] blur-[150px]" />

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-10">
            {/* Top branding */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-5 flex items-center gap-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/10 text-blue-400">
                <Code2 size={19} />
              </div>

              <span className="text-sm font-bold tracking-[0.2em]">
                MEET<span className="text-blue-400">.DEV</span>
              </span>
            </motion.div>

            {/* 3D Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative flex h-[330px] w-full max-w-[440px] items-center justify-center [perspective:1000px]"
            >
              {/* Outer rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 24,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-blue-400/20"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
                <span className="absolute bottom-8 right-7 h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_12px_#3b82f6]" />
              </motion.div>

              {/* Second orbital ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[235px] w-[235px] rounded-full border border-cyan-400/20"
                style={{
                  transform: "rotateX(65deg)",
                }}
              >
                <span className="absolute left-5 top-1/2 h-3 w-3 rounded-full border border-cyan-300 bg-cyan-400/30 shadow-[0_0_20px_#22d3ee]" />
              </motion.div>

              {/* Inner orbital ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[185px] w-[185px] rounded-full border border-blue-400/30"
                style={{
                  transform: "rotateY(65deg)",
                }}
              />

              {/* Central glow */}
              <div className="absolute h-40 w-40 rounded-full bg-blue-500/20 blur-[55px]" />

              {/* 3D core */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                  rotateY: [0, 180, 360],
                  rotateX: [0, 12, 0],
                }}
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
                className="relative flex h-28 w-28 items-center justify-center rounded-[28px] border border-blue-300/50 bg-gradient-to-br from-blue-500/30 via-[#101d42] to-cyan-500/20 shadow-[0_0_45px_rgba(37,139,255,0.3),inset_0_0_30px_rgba(59,130,246,0.2)] [transform-style:preserve-3d]"
              >
                <div className="absolute inset-2 rounded-[20px] border border-white/10" />

                <div className="absolute inset-0 rounded-[28px] bg-gradient-to-tr from-transparent via-blue-400/10 to-white/10" />

                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative z-10 text-cyan-300 drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]"
                >
                  <Cpu size={43} strokeWidth={1.2} />
                </motion.div>
              </motion.div>

              {/* Floating technology icons */}
              {technologies.map((tech, index) => {
                const Icon = tech.icon;

                return (
                  <motion.div
                    key={tech.name}
                    animate={{
                      y: [0, -12, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3 + index * 0.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                    className={`absolute flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#0b1428]/90 shadow-[0_8px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl ${tech.className}`}
                    style={{
                      top:
                        index === 0
                          ? "12%"
                          : index === 1
                            ? "22%"
                            : index === 2
                              ? "69%"
                              : "74%",
                      left:
                        index === 0
                          ? "12%"
                          : index === 1
                            ? "79%"
                            : index === 2
                              ? "17%"
                              : "77%",
                    }}
                  >
                    <Icon size={22} />
                  </motion.div>
                );
              })}

              {/* Small energy particles */}
              {[0, 1, 2, 3, 4, 5].map((particle) => (
                <motion.span
                  key={particle}
                  animate={{
                    y: [0, -35, 0],
                    opacity: [0.15, 1, 0.15],
                    scale: [0.6, 1.2, 0.6],
                  }}
                  transition={{
                    duration: 2.5 + particle * 0.3,
                    repeat: Infinity,
                    delay: particle * 0.4,
                  }}
                  className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]"
                  style={{
                    left: `${15 + particle * 13}%`,
                    top: `${25 + (particle % 3) * 25}%`,
                  }}
                />
              ))}
            </motion.div>

            {/* Main title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-1 text-center"
            >
              <div className="mb-3 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-cyan-400">
                <Zap size={12} />
                Digital Experience
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Building the{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  Future.
                </span>
              </h1>

              <p className="mt-3 text-sm text-slate-500">
                Crafting modern digital experiences with code.
              </p>
            </motion.div>

            {/* Terminal status */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-9 w-full max-w-md rounded-xl border border-blue-400/15 bg-[#0a1222]/80 p-4 shadow-[0_15px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Terminal size={14} className="text-blue-400" />
                  system.initialization
                </div>

                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-400/70" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
                  <span className="h-2 w-2 rounded-full bg-green-400/70" />
                </div>
              </div>

              <div className="flex min-h-6 items-center gap-2 font-mono text-xs">
                <span className="text-cyan-400">&gt;</span>

                <AnimatePresence mode="wait">
                  <motion.span
                    key={messageIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="text-slate-300"
                  >
                    {loadingMessages[messageIndex]}
                  </motion.span>
                </AnimatePresence>

                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="h-3 w-1 bg-cyan-400"
                />
              </div>

              {/* Progress bar */}
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
                  <span className="text-slate-500">LOADING CORE MODULES</span>

                  <span className="text-cyan-400">
                    {progress.toString().padStart(3, "0")}%
                  </span>
                </div>

                <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.2 }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-7 flex items-center gap-2 text-[9px] font-medium tracking-[0.3em] text-slate-600"
            >
              <Layers3 size={12} />
              MEET.DEV
              <span className="text-blue-500">/</span>
              DESIGN · DEVELOP · INNOVATE
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// "use client";

// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import { Code2, Layers3 } from "lucide-react";

// export default function LoadingScreen() {
//   const [progress, setProgress] = useState(0);
//   const [isComplete, setIsComplete] = useState(false);

//   useEffect(() => {
//     let currentProgress = 0;

//     const interval = window.setInterval(() => {
//       currentProgress += Math.floor(Math.random() * 9) + 3;

//       if (currentProgress >= 100) {
//         currentProgress = 100;
//         window.clearInterval(interval);

//         window.setTimeout(() => {
//           setIsComplete(true);
//         }, 350);
//       }

//       setProgress(currentProgress);
//     }, 90);

//     return () => window.clearInterval(interval);
//   }, []);

//   return (
//     <AnimatePresence>
//       {!isComplete && (
//         <motion.div
//           initial={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.7, ease: "easeInOut" }}
//           className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#080D18]"
//         >
//           {/* Background */}
//           <div className="absolute inset-0 grid-pattern opacity-20" />

//           <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.09] blur-[120px]" />

//           {/* Content */}
//           <div className="relative z-10 w-full max-w-sm px-8">
//             <motion.div
//               initial={{ opacity: 0, y: 20, scale: 0.9 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               transition={{ duration: 0.7 }}
//               className="flex flex-col items-center"
//             >
//               {/* Logo */}
//               <motion.div
//                 animate={{
//                   boxShadow: [
//                     "0 0 15px rgba(37,139,255,0.1)",
//                     "0 0 35px rgba(37,139,255,0.3)",
//                     "0 0 15px rgba(37,139,255,0.1)",
//                   ],
//                 }}
//                 transition={{ duration: 2, repeat: Infinity }}
//                 className="mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400"
//               >
//                 <Layers3 size={38} strokeWidth={1.5} />
//               </motion.div>

//               {/* Brand */}
//               <h1 className="text-3xl font-bold tracking-tight text-white">
//                 MEET<span className="text-blue-400">.DEV</span>
//               </h1>

//               <p className="mt-3 text-xs font-medium uppercase tracking-[0.35em] text-slate-500">
//                 Software Developer
//               </p>

//               {/* Code Icon */}
//               <div className="mt-12 flex items-center gap-2 text-sm text-slate-400">
//                 <Code2 size={16} className="text-blue-400" />

//                 <motion.span
//                   animate={{ opacity: [0.4, 1, 0.4] }}
//                   transition={{ duration: 1.4, repeat: Infinity }}
//                 >
//                   Initializing experience...
//                 </motion.span>
//               </div>

//               {/* Progress */}
//               <div className="mt-7 w-full">
//                 <div className="mb-3 flex items-center justify-between">
//                   <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
//                     Loading portfolio
//                   </span>

//                   <span className="font-mono text-sm font-semibold text-blue-400">
//                     {progress}%
//                   </span>
//                 </div>

//                 <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
//                   <motion.div
//                     className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 shadow-[0_0_15px_rgba(37,139,255,0.7)]"
//                     animate={{ width: `${progress}%` }}
//                     transition={{ duration: 0.2 }}
//                   />
//                 </div>
//               </div>

//               <p className="mt-8 text-[10px] tracking-widest text-slate-600">
//                 DESIGN · DEVELOP · INNOVATE
//               </p>
//             </motion.div>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }
