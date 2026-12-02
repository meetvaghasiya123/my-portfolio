"use client";

import {
  Code2,
  Database,
  Layers3,
  Server,
  Workflow,
  Globe,
} from "lucide-react";

import { motion } from "motion/react";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Globe,
    accent: "from-blue-500/20 to-cyan-500/5",
    skills: [
      { name: "React.js", detail: "UI Development", symbol: "R" },
      { name: "Next.js", detail: "React Framework", symbol: "N" },
      { name: "TypeScript", detail: "Type Safety", symbol: "TS" },
      { name: "JavaScript", detail: "Programming", symbol: "JS" },
      { name: "Tailwind CSS", detail: "Styling", symbol: "TW" },
      { name: "HTML & CSS", detail: "Web Fundamentals", symbol: "HC" },
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Developing APIs and application-side logic.",
    icon: Server,
    accent: "from-emerald-500/20 to-green-500/5",
    skills: [
      { name: "Node.js", detail: "Runtime Environment", symbol: "N" },
      { name: "Express.js", detail: "Backend Framework", symbol: "EX" },
      { name: "REST APIs", detail: "API Development", symbol: "API" },
      { name: "Mongoose", detail: "ODM", symbol: "M" },
      { name: "Postman", detail: "API Testing", symbol: "PM" },
    ],
  },
  {
    number: "03",
    title: "Database & State",
    description: "Working with data storage and application state.",
    icon: Database,
    accent: "from-violet-500/20 to-purple-500/5",
    skills: [
      { name: "MongoDB", detail: "NoSQL Database", symbol: "DB" },
      { name: "MySQL", detail: "Relational Database", symbol: "SQL" },
      { name: "Redux Toolkit", detail: "State Management", symbol: "RT" },
    ],
  },
  {
    number: "04",
    title: "Tools & Workflow",
    description: "Tools and technologies used in everyday development.",
    icon: Workflow,
    accent: "from-orange-500/20 to-amber-500/5",
    skills: [
      { name: "Git", detail: "Version Control", symbol: "G" },
      { name: "GitHub", detail: "Code Hosting", symbol: "GH" },
      { name: "VS Code", detail: "Code Editor", symbol: "VS" },
    ],
  },
];

const additionalTechnologies = ["Angular", "ASP.NET Core"];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />

      <div className="container-custom relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-400">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            TECHNICAL EXPERTISE
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Technologies I<span className="text-gradient"> Work With.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
            A collection of technologies and tools I use to build modern web
            applications and solve development challenges.
          </p>
        </motion.div>

        {/* Skill groups */}
        <div className="grid gap-5 lg:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                }}
                className="glass group relative overflow-hidden rounded-3xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 sm:p-8"
              >
                {/* Card background glow */}
                <div
                  className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${group.accent} opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative">
                  {/* Card heading */}
                  <div className="mb-8 flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-white sm:text-xl">
                          {group.title}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-slate-600">
                      /{group.number}
                    </span>
                  </div>

                  {/* Technology cards */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {group.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -4, scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors duration-300 hover:border-primary/30 hover:bg-primary/[0.06]"
                      >
                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111E32] font-mono text-xs font-bold text-blue-400">
                          {skill.symbol}
                        </div>

                        <h4 className="text-sm font-semibold text-slate-200">
                          {skill.name}
                        </h4>

                        <p className="mt-1 text-[11px] text-slate-500">
                          {skill.detail}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional exposure */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Layers3 size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Additional Technology Exposure
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Technologies explored during internship and learning.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {additionalTechnologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex items-center gap-3 text-sm text-slate-500"
        >
          <Code2 size={18} className="shrink-0 text-primary" />
          <p>
            Continuously learning, experimenting and improving my development
            skills.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
