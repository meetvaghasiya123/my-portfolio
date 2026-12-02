"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X, Layers3 } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  // { name: "GitHub", href: "#github" },
  { name: "Experience", href: "#experience" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const mobileNavigationId = useId();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;

    document.body.style.overflow = "hidden";

    const animationFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const drawer = drawerRef.current;

      if (!drawer) return;

      const focusableElements = drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          document.activeElement === drawer)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      document.removeEventListener("keydown", handleKeyDown);

      document.body.style.overflow = previousOverflow;

      menuButton?.focus();
    };
  }, [isOpen]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className="glass-strong mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3.5 shadow-2xl shadow-black/10"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Meet Vaghasiya home"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-blue-500/20 transition-transform duration-300 group-hover:rotate-12"
          >
            <Layers3 size={20} strokeWidth={2.2} />
          </span>

          <span className="text-lg font-bold tracking-tight text-white">
            MEET<span className="text-primary">.DEV</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative rounded-sm py-2 text-sm font-medium text-slate-400 transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {link.name}

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full"
              />
            </a>
          ))}
        </div>

        {/* Desktop Contact CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-lg hover:shadow-blue-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary lg:flex"
        >
          Let&apos;s Talk
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open navigation"
          aria-expanded={isOpen}
          aria-controls={mobileNavigationId}
          aria-haspopup="dialog"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary lg:hidden"
        >
          <Menu aria-hidden="true" size={21} />
        </button>
      </nav>

      {/* Mobile Full-Screen Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background Overlay */}
            <motion.button
              type="button"
              tabIndex={-1}
              aria-label="Close navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[60] cursor-default bg-black/70 backdrop-blur-sm lg:hidden"
            />

            {/* Side Drawer */}
            <motion.aside
              ref={drawerRef}
              id={mobileNavigationId}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 30,
              }}
              className="glass-strong fixed inset-y-0 right-0 z-[70] flex h-dvh w-full flex-col overflow-y-auto border-l border-white/10 bg-[#080D18] p-6 shadow-2xl shadow-black/40 lg:hidden"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <a
                  href="#home"
                  onClick={closeMenu}
                  aria-label="Meet Vaghasiya home"
                  className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-blue-500/20"
                  >
                    <Layers3 size={20} strokeWidth={2.2} />
                  </span>

                  <span className="text-lg font-bold tracking-tight text-white">
                    MEET<span className="text-primary">.DEV</span>
                  </span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <X aria-hidden="true" size={21} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav
                aria-label="Mobile navigation"
                className="flex flex-1 flex-col justify-center gap-2 py-8"
              >
                <p
                  aria-hidden="true"
                  className="mb-4 px-4 text-[10px] font-semibold tracking-[0.25em] text-slate-500"
                >
                  NAVIGATION
                </p>

                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.12 + index * 0.06,
                      duration: 0.35,
                    }}
                    className="group flex items-center justify-between rounded-xl border border-transparent px-4 py-4 text-lg font-medium text-slate-300 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10 hover:text-white focus-visible:border-primary/40 focus-visible:bg-primary/10 focus-visible:text-white focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span>{link.name}</span>

                    <ArrowUpRight
                      aria-hidden="true"
                      size={18}
                      className="text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                    />
                  </motion.a>
                ))}
              </nav>

              {/* Drawer Footer */}
              <div className="border-t border-white/10 pt-6">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-dark hover:shadow-lg hover:shadow-blue-500/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Let&apos;s Talk
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>

                <p className="mt-5 text-center text-xs text-slate-500">
                  Building ideas into reality.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
