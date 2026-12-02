"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import gsap from "gsap";

const HeroScene = dynamic(() => import("@/features/hero/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="h-[340px] w-full animate-pulse rounded-full bg-blue-500/5 sm:h-[450px] lg:h-[560px]" />
  ),
});

const technologies = [
  "MongoDB",
  "Express.js",
  "React.js",
  "Node.js",
  "Next.js",
  "TypeScript",
  "Tailwind Css",
];

const portalParticles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${10 + ((index * 37) % 80)}%`,
  top: `${10 + ((index * 23) % 80)}%`,
  delay: index * 0.045,
}));

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const transitionTimerRef = useRef<number | null>(null);

  // NEW: Mobile Explore button reference
  const mobileExploreButtonRef = useRef<HTMLButtonElement>(null);

  // NEW: Detect when the mobile Explore button becomes visible
  const [isMobileExploreReady, setIsMobileExploreReady] = useState(false);

  const [hasExplored, setHasExplored] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [destinationId, setDestinationId] = useState("about");

  // Start the cinematic explore transition
  const startExplore = useCallback(
    (targetId = "about") => {
      if (hasExplored) {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        return;
      }

      if (isTransitioning) return;

      setDestinationId(targetId);
      setIsTransitioning(true);

      transitionTimerRef.current = window.setTimeout(() => {
        setHasExplored(true);
        setIsTransitioning(false);
      }, 1900);
    },
    [hasExplored, isTransitioning],
  );

  // Keyboard shortcuts: Enter and Backspace start the cinematic experience
  useEffect(() => {
    const handleExploreKeyboard = (event: KeyboardEvent) => {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }

      const target = event.target;

      // Do not interfere with typing or native interactive controls
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest('input, textarea, select, [contenteditable="true"]'))
      ) {
        return;
      }

      if (hasExplored || isTransitioning) return;

      // if (event.key === "Enter" || event.key === "Backspace") {
      if (event.key === "Enter" || event.code === "Space") {
        event.preventDefault();
        startExplore("about");
      }
    };

    window.addEventListener("keydown", handleExploreKeyboard);

    return () => {
      window.removeEventListener("keydown", handleExploreKeyboard);
    };
  }, [hasExplored, isTransitioning, startExplore]);

  /*
   * OLD CODE:
   * Previously, scrolling was locked immediately on all devices.
   * This prevented mobile users from reaching the Explore button.
   *
   * useEffect(() => {
   *   if (hasExplored) return;
   *
   *   const html = document.documentElement;
   *   const body = document.body;
   *
   *   html.style.overflow = "hidden";
   *   body.style.overflow = "hidden";
   *
   * }, [hasExplored]);
   */

  // DESKTOP: Preserve the original scroll-lock behavior.
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    if (!desktopQuery.matches || hasExplored) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const preventScroll = (event: Event) => {
      event.preventDefault();
    };

    const preventKeyboardScroll = (event: KeyboardEvent) => {
      const target = event.target;

      if (
        target instanceof HTMLElement &&
        target.closest(
          'input, textarea, select, [contenteditable="true"], button, a, [role="button"]',
        )
      ) {
        return;
      }

      const scrollKeys = [
        "ArrowDown",
        "ArrowUp",
        "PageDown",
        "PageUp",
        "Home",
        "End",
        " ",
      ];

      if (scrollKeys.includes(event.key)) {
        event.preventDefault();
      }
    };

    // Route desktop internal navigation through the explore transition
    const handleInternalNavigation = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');

      if (!anchor) return;

      const targetId = anchor.getAttribute("href")?.slice(1);

      if (!targetId || targetId === "home") return;

      event.preventDefault();
      startExplore(targetId);
    };

    window.addEventListener("wheel", preventScroll, {
      passive: false,
    });

    window.addEventListener("touchmove", preventScroll, {
      passive: false,
    });

    window.addEventListener("keydown", preventKeyboardScroll);

    document.addEventListener("click", handleInternalNavigation, true);

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;

      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventKeyboardScroll);

      document.removeEventListener("click", handleInternalNavigation, true);
    };
  }, [hasExplored, startExplore]);

  /*
   * OLD MOBILE BEHAVIOR:
   * Mobile scrolling was previously allowed continuously.
   *
   * UPDATED:
   * Observe the Explore button and lock scrolling once
   * at least 60% of the button is visible.
   */
  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1023px)");

    if (!mobileQuery.matches || hasExplored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsMobileExploreReady(false);
      return;
    }

    const button = mobileExploreButtonRef.current;

    if (!button) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          setIsMobileExploreReady(true);
        }
      },
      {
        threshold: [0, 0.6, 1],
      },
    );

    observer.observe(button);

    return () => observer.disconnect();
  }, [hasExplored]);

  /*
   * OLD CODE:
   * No mobile scroll locking after reaching the Explore button.
   *
   * UPDATED:
   * Freeze the mobile page at its current position.
   * Preserve the scroll position so the button stays visible.
   */
  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1023px)");

    if (!mobileQuery.matches || !isMobileExploreReady || hasExplored) {
      return;
    }

    const html = document.documentElement;
    const body = document.body;

    const scrollY = window.scrollY;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyPosition = body.style.position;
    const previousBodyTop = body.style.top;
    const previousBodyWidth = body.style.width;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";

    const preventScroll = (event: Event) => {
      event.preventDefault();
    };

    // Prevent other internal links from bypassing Explore on mobile
    const handleInternalNavigation = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');

      if (!anchor) return;

      const targetId = anchor.getAttribute("href")?.slice(1);

      if (!targetId || targetId === "home") return;

      event.preventDefault();
    };

    window.addEventListener("wheel", preventScroll, {
      passive: false,
    });

    window.addEventListener("touchmove", preventScroll, {
      passive: false,
    });

    document.addEventListener("click", handleInternalNavigation, true);

    return () => {
      html.style.overflow = previousHtmlOverflow;

      body.style.position = previousBodyPosition;
      body.style.top = previousBodyTop;
      body.style.width = previousBodyWidth;
      body.style.overflow = previousBodyOverflow;

      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);

      document.removeEventListener("click", handleInternalNavigation, true);

      window.scrollTo(0, scrollY);
    };
  }, [isMobileExploreReady, hasExplored]);

  // Scroll to the selected section after unlocking
  useEffect(() => {
    if (!hasExplored) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(destinationId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hasExplored, destinationId]);

  // Clean up transition timer
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Existing GSAP decoration animation
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.to(".hero-decoration", {
        y: -16,
        rotation: 8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => context.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative isolate min-h-screen overflow-hidden pt-32 sm:pt-36 lg:flex lg:items-center lg:pt-28"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-pattern absolute inset-0 opacity-50" />

        <div className="hero-decoration absolute -right-20 top-32 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />

        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-blue-700/10 blur-[110px]" />
      </div>

      <div className="container-custom relative z-10 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        {/* Left content */}
        <div className="relative z-10 max-w-2xl">
          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-blue-400/20 bg-blue-500/[0.07] px-4 py-2"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
            </span>

            <span className="text-xs font-medium tracking-wide text-blue-300 sm:text-sm">
              {/* Open to opportunities */}
              Currently Working at KoffeeKodes Innovations.
            </span>

            <Sparkles size={14} className="text-blue-400" />
          </motion.div>

          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="mb-4 text-sm font-medium tracking-[0.2em] text-slate-400 uppercase"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl leading-[1.08] font-bold tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl xl:text-[82px]"
          >
            Meet
            <br />
            <span className="text-gradient">Vaghasiya.</span>
          </motion.h1>

          {/* Professional title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-7"
          >
            <h2 className="text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
              MERN Stack Developer
            </h2>

            <p className="mt-2 text-base text-slate-400 sm:text-lg">
              Software Developer
              <span className="mx-2 text-primary">/</span>
              Next.js Enthusiast
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base"
          >
            I build modern, scalable and user-focused web applications using the
            MERN stack and modern frontend technologies. Passionate about
            turning ideas into meaningful digital experiences.
          </motion.p>

          {/* Technology tags */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-300"
              >
                {technology}
              </span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2.5 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-blue-500/40"
            >
              Download Resume
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10"
            >
              Explore Projects
              <ArrowDownRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-9 flex items-center gap-5"
          >
            <span className="text-xs font-medium tracking-wider text-slate-500 uppercase">
              Find me on
            </span>

            <a
              href="https://github.com/meetvaghasiya123/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:text-white"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/meet-vaghasiya-93439b307/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:text-blue-400"
            >
              <FaLinkedinIn size={21} />
            </a>
          </motion.div>
        </div>

        {/* Right side: 3D visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.3,
            duration: 1.1,
            ease: "easeOut",
          }}
          className="relative mx-auto w-full max-w-[600px]"
        >
          <HeroScene />

          {/* Floating decorative card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="glass absolute bottom-[12%] left-0 hidden rounded-2xl px-4 py-3 shadow-xl sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <Sparkles size={20} />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Creative Developer
                </p>
                <p className="text-xs text-slate-400">
                  Building digital experiences
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* OLD BUTTON CODE - preserved for reference:
          Previously positioned absolutely on all screen sizes.

      {!hasExplored && (
        <motion.button
          type="button"
          onClick={() => startExplore("about")}
          disabled={isTransitioning}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1.2 },
            y: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-blue-400 disabled:cursor-wait"
          aria-label="Click to explore the portfolio"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase">
            {isTransitioning ? "Entering experience" : "Scroll to explore"}
          </span>

          <ArrowDown size={16} />
        </motion.button>
      )}
      */}

      {/* UPDATED BUTTON:
          Mobile: Normal document flow, after all Hero content.
          Desktop: Original absolute positioning.
      */}
      {!hasExplored && (
        <motion.button
          ref={mobileExploreButtonRef}
          type="button"
          onClick={() => startExplore("about")}
          disabled={isTransitioning}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1.2 },
            y: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="relative z-20 mx-auto mt-12 mb-8 flex w-fit flex-col items-center gap-2 text-slate-400 transition-colors hover:text-blue-400 disabled:cursor-wait lg:absolute lg:bottom-7 lg:left-1/2 lg:mt-0 lg:mb-0 lg:-translate-x-1/2"
          aria-label="Click to explore the portfolio"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase">
            {isTransitioning ? "Entering experience" : "Scroll to explore"}
          </span>

          <ArrowDown size={16} />
        </motion.button>
      )}

      {/* OLD PORTAL CODE:
          Previously the fixed overlay was rendered inside Hero.
          Some mobile browsers can offset fixed elements inside transformed parents.
      */}

      {/* UPDATED: Render portal directly inside document.body */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isTransitioning && (
              <motion.div
                key="explore-portal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none fixed inset-0 z-[9999] flex h-[100dvh] min-h-[100svh] w-screen items-center justify-center overflow-hidden bg-[#050b18]"
                aria-hidden="true"
              >
                {/* Ambient portal glow */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{
                    opacity: [0, 0.9, 0.6],
                    scale: [0.2, 1.2, 2.8],
                  }}
                  transition={{
                    duration: 1.9,
                    ease: "easeInOut",
                  }}
                  className="absolute h-[40vw] w-[40vw] rounded-full bg-blue-600/30 blur-[100px]"
                />

                {/* Outer 3D portal ring */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.05,
                    rotateX: 70,
                    rotateZ: -90,
                  }}
                  animate={{
                    opacity: [0, 1, 0.8],
                    scale: [0.05, 0.85, 3.8],
                    rotateX: [70, 0, 35],
                    rotateZ: [-90, 180, 360],
                  }}
                  transition={{
                    duration: 1.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="absolute h-[min(52vw,52vh)] w-[min(52vw,52vh)] rounded-full border-2 border-cyan-300/70 shadow-[0_0_35px_rgba(34,211,238,0.7),inset_0_0_35px_rgba(34,211,238,0.3)] sm:h-[min(65vw,65vh)] sm:w-[min(65vw,65vh)]"
                />

                {/* Second portal ring */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.05,
                    rotateY: 80,
                    rotateZ: 90,
                  }}
                  animate={{
                    opacity: [0, 0.9, 0.5],
                    scale: [0.05, 0.65, 2.7],
                    rotateY: [80, 0, 360],
                    rotateZ: [90, -180, -360],
                  }}
                  transition={{
                    duration: 1.9,
                    ease: "easeInOut",
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="absolute h-[min(40vw,40vh)] w-[min(40vw,40vh)] rounded-full border border-blue-400/80 shadow-[0_0_50px_rgba(59,130,246,0.7),inset_0_0_30px_rgba(59,130,246,0.3)] sm:h-[min(48vw,48vh)] sm:w-[min(48vw,48vh)]"
                />

                {/* Inner energy ring */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.1, rotate: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.1, 1, 2.2],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 1.5,
                    ease: "easeInOut",
                  }}
                  className="absolute h-28 w-28 rounded-full border-[3px] border-cyan-200 shadow-[0_0_50px_#22d3ee] sm:h-36 sm:w-36"
                />

                {/* Central energy core */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0,
                    rotateX: 0,
                    rotateY: 0,
                  }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: [0, 1, 1.4, 2.5],
                    rotateX: [0, 180, 360],
                    rotateY: [0, 180, 360],
                  }}
                  transition={{
                    duration: 1.8,
                    ease: "easeInOut",
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-[28px] border border-cyan-200/80 bg-gradient-to-br from-blue-500/50 via-[#10234a] to-cyan-400/40 shadow-[0_0_80px_rgba(34,211,238,0.9)] backdrop-blur-xl sm:h-24 sm:w-24"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-2 rounded-[22px] border border-white/30"
                  />

                  <span className="text-3xl font-light text-cyan-100 drop-shadow-[0_0_15px_#22d3ee]">
                    {"</>"}
                  </span>
                </motion.div>

                {/* Flying energy particles */}
                {portalParticles.map((particle) => (
                  <motion.span
                    key={particle.id}
                    initial={{
                      opacity: 0,
                      scale: 0,
                      x: 0,
                      y: 0,
                    }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1.8, 0],
                      x: [0, (Number(particle.left.replace("%", "")) - 50) * 8],
                      y: [0, (Number(particle.top.replace("%", "")) - 50) * 8],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: particle.delay,
                      ease: "easeOut",
                    }}
                    style={{
                      left: particle.left,
                      top: particle.top,
                    }}
                    className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_15px_#22d3ee]"
                  />
                ))}

                {/* Transition text */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: [20, 0, 0, -15],
                  }}
                  transition={{
                    duration: 1.8,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-[calc(12%+env(safe-area-inset-bottom))] flex flex-col items-center gap-2 sm:bottom-[18%]"
                >
                  <span className="text-[10px] font-semibold tracking-[0.4em] text-cyan-300 sm:text-xs">
                    ENTERING THE EXPERIENCE
                  </span>

                  <span className="h-px w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
