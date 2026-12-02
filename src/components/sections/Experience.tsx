"use client";

import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  Building2,
  BookOpen,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    type: "INTERNSHIP",
    title: "Full Stack Development Intern",
    organization: "Mandatly Inc.",
    description:
      "Worked on web development tasks involving Joomla extensions and Drupal modules. Gained practical exposure to building and extending web-based applications.",
    technologies: ["Joomla", "Drupal", "Angular", "ASP.NET Core"],
    icon: BriefcaseBusiness,
    current: false,
  },
  {
    id: 2,
    type: "INTERNSHIP/EMPLOYEE",
    title: "MERN Stack Developer/Next.js Developer",
    organization: "KoffeeKodes Innovations",
    description:
      "Worked on Realtime Projects such as NeoManthan and TapiPe using Next.js, Modern Redux Toolkit, Typescript, Tailwind Css. and also For Self Practice build FixFLow Operations Saas.",
    // description:
    //   "Learned backend development fundamentals, REST API development, server-side programming, and database operations through practical exercises.",
    technologies: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "Typescript",
      "Tailwind Css",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    // technologies: ["Node.js", "Express.js", "MongoDB", "MySQL"],
    icon: Code2,
    current: false,
  },
];

const education = [
  {
    id: 1,
    degree: "B.Tech – Computer Science & Engineering",
    institution: "Parul University",
    description:
      "Studied computer science fundamentals, programming, software development concepts, and core engineering subjects.",
    icon: GraduationCap,
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-blue-500/5 blur-[120px]" />

      <div className="container-custom relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            <span className="h-px w-8 bg-blue-400" />
            My Journey
          </span>

          <h2 className="section-heading">
            Experience & <span className="text-gradient">Education</span>
          </h2>

          <p className="section-description">
            My learning journey, practical experience, and the foundations that
            continue to shape my growth as a software developer.
          </p>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Experience Timeline */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                <BriefcaseBusiness size={19} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">
                  Professional Experience
                </h3>
                <p className="text-sm text-slate-500">
                  Practical learning & development
                </p>
              </div>
            </div>

            <div className="relative space-y-6 pl-5 before:absolute before:bottom-8 before:left-[3px] before:top-3 before:w-px before:bg-gradient-to-b before:from-blue-500 before:to-transparent">
              {experiences.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.15 }}
                    className="glass blue-glow-hover group relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7"
                  >
                    <span className="absolute -left-[25px] top-8 h-3 w-3 rounded-full border-2 border-blue-400 bg-[#080D18] shadow-[0_0_12px_rgba(37,139,255,0.7)]" />

                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                        <Icon size={22} />
                      </div>

                      <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[10px] font-bold tracking-wider text-blue-400">
                        {item.type}
                      </span>
                    </div>

                    <h4 className="mb-2 text-lg font-semibold text-white sm:text-xl">
                      {item.title}
                    </h4>

                    <div className="mb-4 flex items-center gap-2 text-sm text-blue-400">
                      <Building2 size={15} />
                      {item.organization}
                    </div>

                    <p className="mb-5 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                <GraduationCap size={20} />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white">Education</h3>
                <p className="text-sm text-slate-500">Academic foundation</p>
              </div>
            </div>

            {education.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="glass blue-glow-hover rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                    <Icon size={27} />
                  </div>

                  <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                    Bachelor&apos;s Degree
                  </span>

                  <h4 className="mb-3 text-xl font-semibold leading-snug text-white">
                    {item.degree}
                  </h4>

                  <div className="mb-5 flex items-center gap-2 text-sm text-slate-300">
                    <BookOpen size={16} className="text-blue-400" />
                    {item.institution}
                  </div>

                  <p className="text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <GraduationCap size={16} className="text-blue-400" />
                      Computer Science & Engineering
                    </div>
                  </div>
                </motion.article>
              );
            })}

            {/* Learning Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 rounded-2xl border border-blue-400/15 bg-blue-500/[0.05] p-6"
            >
              <div className="mb-3 flex items-center gap-2 text-blue-400">
                <Code2 size={18} />
                <span className="text-sm font-semibold">Always Learning</span>
              </div>

              <p className="text-sm leading-7 text-slate-400">
                Focused on continuously improving my development skills through
                hands-on projects, exploring new technologies, and building
                practical solutions.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
