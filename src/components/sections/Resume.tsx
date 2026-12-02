"use client";

import { motion } from "motion/react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  FileText,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Layers3,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "MERN Stack Development",
    description:
      "Building responsive frontend experiences and backend applications.",
  },
  {
    icon: Layers3,
    title: "SaaS Architecture",
    description:
      "Exploring multi-tenant applications, authentication, and role-based access.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Practical Experience",
    description:
      "Hands-on exposure to web development through internship and training.",
  },
  {
    icon: GraduationCap,
    title: "Computer Science",
    description:
      "Academic foundation in computer science and software engineering.",
  },
];

const expertise = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Tailwind CSS",
  "Redux Toolkit",
  "REST APIs",
  "Git & GitHub",
];

export default function Resume() {
  return (
    <section id="resume" className="section-padding relative overflow-hidden">
      <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-blue-500/5 blur-[130px]" />

      <div className="container-custom relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            <span className="h-px w-8 bg-blue-400" />
            Career Profile
          </span>

          <h2 className="section-heading">
            More About <span className="text-gradient">My Profile</span>
          </h2>

          <p className="section-description">
            Explore my technical background, development experience, and the
            skills I bring to building modern software applications.
          </p>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                <Sparkles size={22} />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white">
                  Developer Profile
                </h3>
                <p className="text-sm text-slate-500">
                  Skills, experience & career highlights
                </p>
              </div>
            </div>

            <p className="mb-8 text-sm leading-8 text-slate-400 sm:text-base">
              I am an aspiring software developer focused on building modern web
              applications using the MERN stack and Next.js. I enjoy working
              across frontend and backend technologies, learning software
              architecture, and turning ideas into practical applications.
            </p>

            <div className="mb-9 grid gap-4 sm:grid-cols-2">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors hover:border-blue-400/20"
                  >
                    <Icon size={20} className="mb-3 text-blue-400" />

                    <h4 className="mb-2 text-sm font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="text-xs leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mb-8">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
                Technical Expertise
              </h4>

              <div className="flex flex-wrap gap-2">
                {expertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-blue-400/10 bg-blue-500/[0.06] px-3 py-2 text-xs font-medium text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-3 rounded-xl bg-blue-500 px-6 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(37,139,255,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-400 hover:shadow-[0_0_40px_rgba(37,139,255,0.35)]"
            >
              <ArrowDownToLine size={18} />
              Download My Resume
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          {/* Right Resume Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotateY: -8 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/[0.08] blur-2xl" />

            <div className="glass-strong relative overflow-hidden rounded-2xl border border-blue-400/20 p-6 shadow-2xl sm:p-8">
              {/* Document Top */}
              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <FileText size={23} />
                  </div>

                  <div>
                    <p className="font-semibold text-white">Meet Vaghasiya</p>
                    <p className="text-xs text-slate-500">
                      MERN Stack Developer
                    </p>
                  </div>
                </div>

                <span className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-2 py-1 text-[10px] font-semibold tracking-wider text-blue-400">
                  RESUME
                </span>
              </div>

              {/* Document Content */}
              <div className="space-y-6">
                <div>
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
                    <span className="h-1 w-1 rounded-full bg-blue-400" />
                    Professional Summary
                  </div>

                  <div className="space-y-2">
                    <div className="h-2 w-full rounded-full bg-white/10" />
                    <div className="h-2 w-[92%] rounded-full bg-white/10" />
                    <div className="h-2 w-[78%] rounded-full bg-white/10" />
                  </div>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
                    <span className="h-1 w-1 rounded-full bg-blue-400" />
                    Technical Skills
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "React",
                      "Next.js",
                      "Node.js",
                      "MongoDB",
                      "Express",
                      "Typescript",
                      "Tailwind Css",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-white/[0.06] px-2.5 py-1.5 text-[10px] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
                    <span className="h-1 w-1 rounded-full bg-blue-400" />
                    Experience
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
                      <p className="text-xs font-semibold text-white">
                        Full Stack Development Intern
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        Mandatly Inc.
                      </p>
                    </div>

                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
                      <p className="text-xs font-semibold text-white">
                        MERN Stack Developer / Next.js Developer
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        KoffeeKodes Innovations
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
                    <span className="h-1 w-1 rounded-full bg-blue-400" />
                    Education
                  </div>

                  <p className="text-xs font-semibold text-white">
                    B.Tech – Computer Science & Engineering
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Parul University
                  </p>
                </div>
              </div>

              {/* Bottom */}
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CheckCircle2 size={14} className="text-blue-400" />
                  Professional Profile
                </div>

                <span className="text-[10px] tracking-widest text-slate-600">
                  MEET.DEV
                </span>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="glass absolute -right-3 top-16 rounded-xl border border-blue-400/20 p-3 shadow-xl sm:-right-8"
            >
              <div className="flex items-center gap-2">
                <ArrowDownToLine size={17} className="text-blue-400" />
                <span className="text-xs font-semibold text-white">
                  Resume Ready
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
