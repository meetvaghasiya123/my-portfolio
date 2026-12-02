"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  X,
  ExternalLink,
  Layers3,
  Target,
  Lightbulb,
  Code2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export interface CaseStudyProject {
  title: string;
  category: string;
  description: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

interface ProjectCaseStudyProps {
  project: CaseStudyProject | null;
  onClose: () => void;
}

export default function ProjectCaseStudy({
  project,
  onClose,
}: ProjectCaseStudyProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[10010] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-blue-400/20 bg-[#0C1424] shadow-[0_30px_100px_rgba(0,0,0,0.65)]"
          >
            {/* Header */}
            <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-blue-500/15 via-[#101C30] to-[#0C1424] p-6 sm:p-9">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={19} />
              </button>

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                {project.category}
              </span>

              <h2
                id="case-study-title"
                className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {project.title}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"
                  >
                    Live Project
                    <ExternalLink size={15} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <FaGithub size={16} />
                    Source Code
                  </a>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="max-h-[55vh] space-y-8 overflow-y-auto p-6 sm:p-9">
              <section>
                <div className="mb-3 flex items-center gap-3">
                  <Layers3 className="text-blue-400" size={20} />
                  <h3 className="text-lg font-semibold text-white">
                    Project Overview
                  </h3>
                </div>

                <p className="text-sm leading-7 text-slate-400">
                  {project.overview}
                </p>
              </section>

              <section>
                <div className="mb-3 flex items-center gap-3">
                  <Target className="text-blue-400" size={20} />
                  <h3 className="text-lg font-semibold text-white">
                    Challenge
                  </h3>
                </div>

                <p className="text-sm leading-7 text-slate-400">
                  {project.challenge}
                </p>
              </section>

              <section>
                <div className="mb-3 flex items-center gap-3">
                  <Lightbulb className="text-blue-400" size={20} />
                  <h3 className="text-lg font-semibold text-white">
                    Implementation
                  </h3>
                </div>

                <p className="text-sm leading-7 text-slate-400">
                  {project.solution}
                </p>
              </section>

              <section>
                <div className="mb-4 flex items-center gap-3">
                  <Code2 className="text-blue-400" size={20} />
                  <h3 className="text-lg font-semibold text-white">
                    Key Features
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-sm text-slate-300"
                    >
                      <span className="mr-2 text-blue-400">✦</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-4 text-lg font-semibold text-white">
                  Technologies Used
                </h3>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-blue-400/15 bg-blue-500/[0.07] px-3 py-2 text-xs font-medium text-blue-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
