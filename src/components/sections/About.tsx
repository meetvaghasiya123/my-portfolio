"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Layers3,
  Server,
} from "lucide-react";
import { motion } from "motion/react";

const journey = [
  {
    icon: GraduationCap,
    title: "Computer Science Engineering",
    organization: "Parul University",
    description:
      "Building a foundation in computer science, software development and problem-solving.",
    type: "EDUCATION",
  },
  {
    icon: BriefcaseBusiness,
    title: "Full Stack Developer Intern",
    organization: "Mandatly Inc.",
    description:
      "Worked on Joomla extensions and Drupal modules, with exposure to Angular and ASP.NET Core.",
    type: "INTERNSHIP",
  },
  {
    icon: Server,
    title: "MERN Stack Developer/Next Js Developer",
    organization: "KoffeeKodes Innovations",
    description:
      "Worked on Realtime Projects such as NeoManthan and TapiPe using Next.js, Modern Redux Toolkit, Typescript, Tailwind Css. and also For Self Practice build FixFLow Operations Saas.",
    type: "INTERNSHIP/EMPLOYEE",
    // type: "TRAINING",
  },
];

const strengths = [
  {
    icon: Code2,
    title: "MERN Stack Development",
    description:
      "Building web applications across frontend and backend technologies.",
  },
  {
    icon: Server,
    title: "Backend Engineering",
    description:
      "Creating REST APIs, authentication systems and database-driven applications.",
  },
  {
    icon: Layers3,
    title: "Modern Web Technologies",
    description:
      "Exploring Next.js, TypeScript and scalable frontend architectures.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-custom relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-400">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            GET TO KNOW ME
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            More Than Just
            <span className="text-gradient"> Writing Code.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
            A developer focused on building meaningful digital experiences
            through clean code, creative thinking and continuous learning.
          </p>
        </motion.div>

        {/* Main About layout */}
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Introduction card */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="glass rounded-3xl border border-white/10 p-7 sm:p-9"
          >
            <div className="mb-8 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                <Code2 size={24} />
              </div>

              <span className="font-mono text-xs text-slate-500">
                01 / INTRODUCTION
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Hello, I&apos;m Meet.
            </h3>

            <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
              I&apos;m a MERN Stack Developer and Software Developer passionate
              about creating modern, scalable and user-focused web applications.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
              My development journey revolves around JavaScript, React, Node.js
              and modern web technologies. I enjoy working on both frontend
              experiences and backend systems, turning ideas into functional
              applications.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
              Currently, I&apos;m expanding my skills in Next.js, TypeScript and
              advanced software architecture while building practical projects
              that challenge me to become a better developer.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "Problem Solving",
                "Clean Code",
                "Continuous Learning",
                "MERN Stack Development",
                "Software Development",
                "Next Js Developer",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Strengths */}
          <div className="flex flex-col gap-4">
            {strengths.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  whileHover={{ x: 5 }}
                  className="glass group rounded-2xl border border-white/10 p-6 transition-colors duration-300 hover:border-primary/40"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Journey */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-9 mt-24"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">
            MY BACKGROUND
          </span>

          <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            My Development Journey
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
            Every experience has helped me understand software development
            better and grow my technical skills.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {journey.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                className="glass group relative overflow-hidden rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-primary/5 blur-2xl transition-colors group-hover:bg-primary/15" />

                <div className="relative">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon size={23} />
                    </div>

                    <span className="font-mono text-[10px] tracking-wider text-slate-500">
                      {item.type}
                    </span>
                  </div>

                  <h4 className="text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm font-medium text-primary">
                    {item.organization}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-primary/20 bg-primary/[0.06] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="text-xl font-semibold text-white">
              Always learning. Always building.
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Let&apos;s create something meaningful together.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-lg hover:shadow-blue-500/20"
          >
            Let&apos;s Connect
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
