"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Code2, Coffee, Command, Heart, Sparkles, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function EasterEgg() {
  const [isOpen, setIsOpen] = useState(false);

  const sequence = useRef("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const descriptionId = useId();
  const shouldReduceMotion = useReducedMotion();

  // Open and close the secret modal using the keyboard.
  useEffect(() => {
    const secretCode = "meet";

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;

      if (target instanceof HTMLElement) {
        const isTyping = target.closest(
          'input, textarea, select, [contenteditable="true"]',
        );

        if (isTyping) return;
      }

      if (event.key === "Escape") {
        if (isOpen) {
          setIsOpen(false);
        }

        sequence.current = "";
        return;
      }

      if (isOpen) return;

      if (
        event.key.length !== 1 ||
        !/^[a-z]$/i.test(event.key) ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      sequence.current = (sequence.current + event.key.toLowerCase()).slice(
        -secretCode.length,
      );

      if (sequence.current === secretCode) {
        setIsOpen(true);
        sequence.current = "";
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Manage focus and background scrolling while the modal is open.
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousBodyOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      previouslyFocusedElement?.focus();
    };
  }, [isOpen]);

  // Keep keyboard focus inside the modal.
  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;

    const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );

    if (!focusableElements?.length) {
      event.preventDefault();
      dialogRef.current?.focus();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    sequence.current = "";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
          className="fixed inset-0 z-200 flex items-center justify-center bg-[#030712]/85 px-5 py-8 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <motion.div
            ref={dialogRef}
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.85, y: 25 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, y: 15 }
            }
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="easter-egg-title"
            aria-describedby={descriptionId}
            tabIndex={-1}
            onKeyDown={handleDialogKeyDown}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-blue-400/20 bg-[#0C1424] p-7 shadow-[0_0_80px_rgba(37,139,255,0.12)] outline-none sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-500/15 blur-[80px]"
            />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeModal}
              aria-label="Close secret message"
              className="absolute right-5 top-5 z-10 rounded-lg p-2 text-slate-500 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C1424]"
            >
              <X size={19} aria-hidden="true" />
            </button>

            <div className="relative z-10">
              <motion.div
                animate={
                  shouldReduceMotion
                    ? { rotate: 0, scale: 1 }
                    : { rotate: [0, 10, -10, 0], scale: [1, 1.08, 1] }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 2.5, repeat: Infinity }
                }
                aria-hidden="true"
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300"
              >
                <Sparkles size={30} />
              </motion.div>

              <span className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                SECRET DEVELOPER MODE
              </span>

              <h2
                id="easter-egg-title"
                className="mt-3 text-3xl font-bold text-white"
              >
                You found it!
              </h2>

              <p
                id={descriptionId}
                className="mt-4 text-sm leading-7 text-slate-400"
              >
                Not everyone discovers the hidden corners of a website. Thanks
                for exploring mine!
              </p>

              <div className="my-7 rounded-2xl border border-white/10 bg-[#080D18] p-5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Command size={14} aria-hidden="true" />
                  developer-message.txt
                </div>

                <p className="mt-4 font-mono text-sm leading-7 text-emerald-400">
                  &gt; Keep learning.
                  <br />
                  &gt; Keep building.
                  <br />
                  &gt; Keep debugging.
                  <br />
                  &gt; Never stop creating.
                  <span
                    className={shouldReduceMotion ? "" : "animate-pulse"}
                    aria-hidden="true"
                  >
                    _
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Coffee
                    size={14}
                    className="text-amber-400"
                    aria-hidden="true"
                  />
                  Powered by coffee
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Heart
                    size={14}
                    className="text-pink-400"
                    aria-hidden="true"
                  />
                  Built with passion
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C1424]"
              >
                <FaGithub size={17} aria-hidden="true" />
                Back to exploring
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-[10px] tracking-widest text-slate-600">
                <Code2 size={13} aria-hidden="true" />
                YOU UNLOCKED THE SECRET
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
