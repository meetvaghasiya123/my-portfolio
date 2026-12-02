"use client";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiRedux,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { useReducedMotion } from "motion/react";

const technologies = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  //   { name: "HTML", icon: SiGithub, color: "#FFFFFF" },
  //   { name: "CSS", icon: SiGit, color: "#F05032" },
];

const duplicatedTechnologies = [...technologies, ...technologies];

export default function TechStackMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#0C1424]/70 py-10"
    >
      <div className="container-custom mb-7 text-center">
        <p
          id="tech-stack-heading"
          className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400"
        >
          Technologies I Work With
        </p>

        <p className="mt-2 text-sm text-slate-400">
          Building modern applications with a powerful technology stack.
        </p>
      </div>

      <div
        className="tech-marquee group flex w-full overflow-hidden"
        aria-label="Technology stack"
      >
        <div
          className={`tech-marquee-track flex w-max shrink-0 items-center gap-5 pr-5 ${
            shouldReduceMotion
              ? ""
              : "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
          }`}
          style={
            shouldReduceMotion
              ? { animation: "none", transform: "translateX(0)" }
              : undefined
          }
        >
          {duplicatedTechnologies.map((tech, index) => {
            const Icon = tech.icon;
            const isDuplicate = index >= technologies.length;

            return (
              <div
                key={`${tech.name}-${index}`}
                aria-hidden={isDuplicate ? true : undefined}
                className="group/card flex min-w-[155px] items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/[0.08] hover:shadow-[0_8px_30px_rgba(37,139,255,0.12)]"
              >
                <Icon
                  size={25}
                  style={{ color: tech.color }}
                  className="shrink-0 transition-transform duration-300 group-hover/card:scale-110"
                  aria-hidden="true"
                  focusable="false"
                />

                <span className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors group-hover/card:text-white">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
