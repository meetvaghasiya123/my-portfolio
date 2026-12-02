"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
  Layers3,
  Workflow,
  Code2,
  Filter,
} from "lucide-react";

import { motion, AnimatePresence } from "motion/react";

import ProjectCaseStudy from "@/components/sections/ProjectCaseStudy";
import { projectCaseStudies } from "@/data/projectCaseStudies";
import TiltCard from "../ui/TiltCard";

const filters = ["All Projects", "Full Stack", "SaaS", "Frontend"] as const;

type ProjectFilter = (typeof filters)[number];

const projects = [
  {
    number: "01",
    name: "FixFlow Operations",
    category: "FLAGSHIP PROJECT · SAAS",
    tagline: "A smarter way to manage business operations.",
    description:
      "A full-stack, multi-tenant SaaS platform designed to manage maintenance operations, service tickets, work orders, inventory, purchasing and team collaboration.",
    image: "/images/projects/fixflow.png",
    imageAlt: "FixFlow Operations SaaS dashboard screenshot",
    features: [
      "Multi-tenant architecture",
      "Role-based access control",
      "Session-based authentication",
      "Inventory & maintenance management",
      "Subscription management",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
    ],
    icon: Layers3,
    type: ["Full Stack", "SaaS"],
    liveUrl: "https://fixflow-frontend-liart.vercel.app/",
  },
  {
    number: "02",
    name: "The Wild Oasis",
    category: "WEB DEVELOPMENT PROJECT",
    tagline: "A modern web experience for hospitality.",
    description:
      "A web development project focused on creating a polished user experience using modern frontend technologies and responsive layouts.",
    image: "/images/projects/wild-oasis.png",
    imageAlt: "The Wild Oasis website homepage screenshot",
    features: [
      "Modern Next.js application",
      "Responsive user interface",
      "Authentication workflow",
      "Reusable UI components",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS"],
    icon: Workflow,
    type: ["Frontend"],
    liveUrl: "https://the-wild-oasis-web-five.vercel.app/",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projectCaseStudies)[number] | null
  >(null);

  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.type.includes(activeFilter));

  const getCaseStudy = (projectName: string) => {
    return (
      projectCaseStudies.find((caseStudy) => caseStudy.title === projectName) ??
      null
    );
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />

      <div className="container-custom relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10 max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-400">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            SELECTED WORK
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Projects That
            <span className="text-gradient"> Bring Ideas to Life.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
            A look at the applications and experiences I&apos;ve been building
            while exploring modern software development.
          </p>
        </motion.div>

        {/* Project Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-9"
        >
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            <Filter size={14} />
            Filter Projects
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              const count =
                filter === "All Projects"
                  ? projects.length
                  : projects.filter((project) => project.type.includes(filter))
                      .length;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-blue-400/40 bg-blue-500/15 text-blue-300 shadow-[0_0_20px_rgba(37,139,255,0.10)]"
                      : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {filter}

                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? "bg-blue-400/15 text-blue-300"
                        : "bg-white/5 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const Icon = project.icon;

              return (
                <TiltCard className="h-full" key={project.number} intensity={5}>
                  <motion.article
                    key={project.number}
                    layout
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.98 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                    }}
                    className="glass group overflow-hidden rounded-3xl border border-white/10 p-5 transition-colors duration-300 hover:border-primary/30 sm:p-7 lg:p-8"
                  >
                    <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                      {/* Actual Project Screenshot */}
                      {/* <div className="relative min-w-0">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080F1D]">
                          <Image
                            src={project.image}
                            alt={project.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080F1D]/20 via-transparent to-white/[0.02]" />

                          <span className="absolute bottom-3 right-3 rounded-lg border border-white/10 bg-[#080F1D]/75 px-3 py-1.5 font-mono text-[9px] tracking-widest text-slate-300 backdrop-blur-md">
                            {project.number} / PROJECT PREVIEW
                          </span>
                        </div>
                      </div> */}

                      {/* Actual Project Screenshot */}
                      <div className="relative min-w-0">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080F1D]">
                          <Image
                            src={project.image}
                            alt={project.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                          />

                          <span className="absolute bottom-3 right-3 rounded-lg border border-white/10 bg-[#080F1D]/75 px-3 py-1.5 font-mono text-[9px] tracking-widest text-slate-300 backdrop-blur-md">
                            {project.number} / PROJECT PREVIEW
                          </span>
                        </div>
                      </div>

                      {/* Project Details */}
                      <div className="py-2">
                        <div className="mb-5 flex items-center justify-between gap-3">
                          <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-blue-400">
                            {project.category}
                          </span>

                          <span className="font-mono text-xs text-slate-600">
                            /{project.number}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                            <Icon size={22} />
                          </div>

                          <h3 className="text-2xl font-bold text-white sm:text-3xl">
                            {project.name}
                          </h3>
                        </div>

                        <h4 className="mt-4 text-base font-semibold text-slate-200">
                          {project.tagline}
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-slate-400">
                          {project.description}
                        </p>

                        {/* Key Highlights */}
                        <div className="mt-6">
                          <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">
                            KEY HIGHLIGHTS
                          </p>

                          <div className="grid gap-2 sm:grid-cols-2">
                            {project.features.map((feature) => (
                              <div
                                key={feature}
                                className="flex items-start gap-2 text-xs text-slate-300"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Technologies */}
                        <div className="mt-7">
                          <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">
                            BUILT WITH
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-medium text-slate-300"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Project Actions */}
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-lg hover:shadow-blue-500/20"
                            >
                              View Live Project
                              <ExternalLink size={16} />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedProject(getCaseStudy(project.name))
                            }
                            className="inline-flex items-center gap-2 rounded-xl border border-blue-400/25 px-5 py-3 text-sm font-semibold text-blue-400 transition-all duration-300 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-300"
                          >
                            View Case Study
                            <ArrowUpRight size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </TiltCard>
              );
            })}
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-16 text-center">
              <Code2 size={30} className="mx-auto mb-4 text-slate-500" />

              <h3 className="text-lg font-semibold text-white">
                No projects found
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Try selecting another project category.
              </p>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="text-xl font-semibold text-white">
              Have an interesting idea?
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              I&apos;m always interested in building something new.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-primary/30 px-5 py-3 text-sm font-semibold text-blue-400 transition-all duration-300 hover:bg-primary hover:text-white"
          >
            Let&apos;s Talk
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>

      {/* Project Case Study Modal */}
      <ProjectCaseStudy
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
