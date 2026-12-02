"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bug,
  Code2,
  Home,
  Terminal,
} from "lucide-react";

const codeLines = [
  "const page = await findRoute('/unknown');",
  "if (!page) {",
  "  throw new Error('404_NOT_FOUND');",
  "}",
];

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080D18] px-5 py-20">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,139,255,0.12),transparent_55%)]" />

      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-20" />

      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="pointer-events-none absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]"
      />

      <motion.div
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="pointer-events-none absolute -right-40 bottom-1/4 h-80 w-80 rounded-full bg-violet-500/10 blur-[100px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        {/* Brand */}
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-sm font-bold tracking-[0.2em] text-white"
        >
          <Code2 className="text-blue-400" size={22} />
          MEET.DEV
        </Link>

        {/* Error illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto mb-10 max-w-xl"
        >
          <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-[80px]" />

          <div className="relative">
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 1, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="relative"
            >
              <h1
                className="select-none text-[clamp(8rem,28vw,17rem)] font-black leading-none tracking-[-0.09em] text-transparent"
                style={{
                  WebkitTextStroke: "2px rgba(96,165,250,0.65)",
                }}
              >
                404
              </h1>

              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-blue-400/30 bg-[#101C30] shadow-[0_0_50px_rgba(37,139,255,0.2)] sm:h-24 sm:w-24"
              >
                <Bug size={38} className="text-blue-400 sm:h-11 sm:w-11" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Error message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-400/5 px-4 py-2 text-xs font-semibold tracking-wider text-red-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" />
            ERROR 404 · ROUTE NOT FOUND
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Looks like you&apos;re
            <span className="text-gradient"> lost in code.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
            The page you&apos;re looking for doesn&apos;t exist, may have been
            moved, or is temporarily unavailable.
          </p>
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mx-auto mt-10 max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0C1424] text-left shadow-2xl shadow-black/20"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

            <div className="ml-2 flex items-center gap-2 text-xs text-slate-500">
              <Terminal size={13} />
              route-debugger
            </div>
          </div>

          <div className="space-y-3 p-5 font-mono text-xs sm:text-sm">
            {codeLines.map((line, index) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.25 }}
                className={index === 2 ? "text-red-400" : "text-slate-400"}
              >
                <span className="mr-3 text-slate-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {line}
              </motion.p>
            ))}

            <p className="pt-2 text-emerald-400">
              {"// Don't worry. Every great developer gets lost sometimes."}
            </p>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <Home size={17} />
            Back to Home
            <ArrowUpRight size={16} />
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-white/20 hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft size={17} />
            Go Back
          </button>
        </motion.div>

        <p className="mt-12 text-xs tracking-wider text-slate-600">
          DESIGNED & BUILT BY MEET VAGHASIYA
        </p>
      </div>
    </main>
  );
}
