"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  GitCommitHorizontal,
  GitPullRequest,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const GITHUB_USERNAME = "meetvaghasiya123";

const stats = [
  {
    label: "Contributions",
    value: "GitHub activity",
    icon: GitCommitHorizontal,
  },
  {
    label: "Repositories",
    value: "Explore projects",
    icon: FaGithub,
  },
  {
    label: "Open Source",
    value: "Keep building",
    icon: GitPullRequest,
  },
];

export default function GitHubActivity() {
  const profileUrl = `https://github.com/${GITHUB_USERNAME}`;
  const graphUrl = `https://ghchart.rshah.org/258BFF/${GITHUB_USERNAME}`;

  return (
    <section id="github" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-300">
            <FaGithub size={14} aria-hidden="true" />
            OPEN SOURCE JOURNEY
          </span>

          <h2 className="section-heading">
            Building in <span className="text-gradient">Public.</span>
          </h2>

          <p className="section-description">
            A glimpse into my development journey, coding consistency, and
            ongoing work across projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass overflow-hidden rounded-3xl border border-white/10 p-5 sm:p-8"
        >
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10">
                <FaGithub
                  size={30}
                  className="text-blue-300"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  @{GITHUB_USERNAME}
                </h3>
                <p className="text-sm text-slate-400">
                  GitHub Developer Profile
                </p>
              </div>
            </div>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-400/30 px-5 py-3 text-sm font-semibold text-blue-300 transition-all hover:border-blue-400 hover:bg-blue-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              Visit GitHub
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#080D18]/80 p-4 sm:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h4 className="font-semibold text-white">
                Contribution Activity
              </h4>
              <span className="text-xs text-slate-500">
                Public GitHub contribution graph
              </span>
            </div>

            <div className="overflow-x-auto pb-3">
              <Image
                src={graphUrl}
                alt={`${GITHUB_USERNAME}'s GitHub contribution graph`}
                width={828}
                height={128}
                unoptimized
                loading="lazy"
                className="mx-auto h-auto min-w-[650px] max-w-full"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2 text-xs text-slate-500">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className="h-3 w-3 rounded-[3px]"
                  style={{
                    backgroundColor: [
                      "#172338",
                      "#123B65",
                      "#155A9C",
                      "#258BFF",
                      "#60A5FA",
                    ][level],
                  }}
                />
              ))}
              <span>More</span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                >
                  <Icon
                    className="mb-4 text-blue-400"
                    size={22}
                    aria-hidden="true"
                  />
                  <p className="font-semibold text-white">{stat.label}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.value}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
