"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Layers3, Heart, Code2 } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  // Keep initial animation props identical on server and client.
  const animationProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#070B14]">
      {/* Decorative Top Border */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
      />

      <div className="container-custom relative z-10">
        {/* Main Footer */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
          {/* Branding */}
          <motion.div {...animationProps}>
            <a
              href="#home"
              aria-label="Meet Vaghasiya - Back to homepage"
              className="mb-6 inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#070B14]"
            >
              <div
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400"
              >
                <Layers3 size={24} />
              </div>

              <span className="text-xl font-bold tracking-tight text-white">
                MEET<span className="text-blue-400">.DEV</span>
              </span>
            </a>

            <p className="mb-7 max-w-sm text-sm leading-7 text-slate-400">
              Aspiring software developer focused on building modern, scalable
              web applications with the MERN stack and Next.js. Always learning,
              building, and improving.
            </p>

            <div className="flex items-center gap-2 text-sm text-emerald-400">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  aria-hidden="true"
                  className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:animate-none"
                />

                <span
                  aria-hidden="true"
                  className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"
                />
              </span>
              Open to opportunities
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            {...animationProps}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3
              id="footer-links-heading"
              className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white"
            >
              Quick Links
            </h3>

            <nav aria-labelledby="footer-links-heading">
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {footerLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="group inline-flex w-fit items-center gap-1 rounded-sm text-sm text-slate-500 transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#070B14]"
                  >
                    {link.label}

                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </a>
                ))}
              </div>
            </nav>
          </motion.div>

          {/* Social Links */}
          <motion.div
            {...animationProps}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Connect
            </h3>

            <p className="mb-5 text-sm leading-6 text-slate-500">
              Let&apos;s connect and explore opportunities to build something
              great.
            </p>

            <div className="flex gap-3">
              <a
                href="https://github.com/meetvaghasiya123/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in a new tab)"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14]"
              >
                <FaGithub size={19} aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/meet-vaghasiya-93439b307/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14]"
              >
                <FaLinkedinIn size={19} aria-hidden="true" />
              </a>

              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  aria-label="Send an email"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14]"
                >
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/[0.07] py-7 sm:flex-row">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            © {currentYear} Meet Vaghasiya. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            Built with
            <Code2 size={14} aria-hidden="true" className="text-blue-400" />
            and
            <Heart
              size={13}
              aria-hidden="true"
              className="fill-blue-400 text-blue-400"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
