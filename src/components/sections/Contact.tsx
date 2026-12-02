"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageSquare,
  Clock3,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import ContactForm from "./ContactForm";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

const contactDetails = [
  {
    icon: Mail,
    label: "Email Me",
    value: "Let's connect through email",
    href: contactEmail ? `mailto:${contactEmail}` : null,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Gujarat, India",
    href: null,
  },
  {
    icon: Clock3,
    label: "Availability",
    value: "Open to opportunities",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute left-0 top-1/4 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[130px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-indigo-500/[0.05] blur-[120px]" />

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
            Get In Touch
          </span>

          <h2 className="section-heading">
            Let&apos;s Build Something{" "}
            <span className="text-gradient">Great Together.</span>
          </h2>

          <p className="section-description">
            Have an idea, opportunity, or project in mind? I would love to hear
            from you. Let&apos;s start a conversation.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-7 rounded-2xl border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.12] to-transparent p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                <MessageSquare size={23} />
              </div>

              <h3 className="mb-3 text-2xl font-semibold text-white">
                Let&apos;s Talk
              </h3>

              <p className="mb-7 text-sm leading-7 text-slate-400">
                I&apos;m interested in software development opportunities,
                exciting projects, and connecting with people who love building
                useful products.
              </p>

              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                </span>

                <span className="text-sm font-medium text-emerald-400">
                  Open to opportunities
                </span>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-3">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                const content = (
                  <div className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.025] p-4 transition-all duration-300 hover:border-blue-400/20 hover:bg-blue-500/[0.04]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-xs text-slate-500">
                        {item.label}
                      </p>

                      <p className="truncate text-sm font-medium text-slate-200">
                        {item.value}
                      </p>
                    </div>

                    {item.href && (
                      <ArrowUpRight size={17} className="text-slate-500" />
                    )}
                  </div>
                );

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                  >
                    {item.href ? <a href={item.href}>{content}</a> : content}
                  </motion.div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Find Me Online
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/meetvaghasiya123/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-400"
                >
                  <FaGithub size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/meet-vaghasiya-93439b307/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-400"
                >
                  <FaLinkedinIn size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="glass-strong rounded-2xl border border-white/[0.08] p-6 sm:p-8"
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  Send Me a Message
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Fill out the form below to get in touch.
                </p>
              </div>

              <div className="hidden h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 sm:flex">
                <Sparkles size={21} />
              </div>
            </div>

            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
