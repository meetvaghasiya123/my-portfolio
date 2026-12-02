"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        setIsVisible(window.scrollY > 500);
        ticking = false;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.8 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 20, scale: 0.8 }
          }
          whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.08 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.25,
          }}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-6 right-6 z-[100] flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/30 bg-[#101C30]/90 text-blue-400 shadow-[0_0_25px_rgba(37,139,255,0.15)] backdrop-blur-xl transition-colors hover:border-blue-400 hover:bg-blue-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D18]"
        >
          <ArrowUp size={21} strokeWidth={2.2} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// "use client";

// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import { ArrowUp } from "lucide-react";

// export default function BackToTop() {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsVisible(window.scrollY > 500);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   const scrollToTop = () => {
//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)",
//     ).matches;

//     window.scrollTo({
//       top: 0,
//       behavior: prefersReducedMotion ? "instant" : "smooth",
//     });
//   };

//   return (
//     <AnimatePresence>
//       {isVisible && (
//         <motion.button
//           type="button"
//           onClick={scrollToTop}
//           initial={{ opacity: 0, y: 20, scale: 0.8 }}
//           animate={{ opacity: 1, y: 0, scale: 1 }}
//           exit={{ opacity: 0, y: 20, scale: 0.8 }}
//           whileHover={{ y: -4, scale: 1.08 }}
//           whileTap={{ scale: 0.92 }}
//           transition={{ duration: 0.25 }}
//           aria-label="Back to top"
//           title="Back to top"
//           className="fixed bottom-6 right-6 z-[100] flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/30 bg-[#101C30]/90 text-blue-400 shadow-[0_0_25px_rgba(37,139,255,0.15)] backdrop-blur-xl transition-colors hover:border-blue-400 hover:bg-blue-500 hover:text-white"
//         >
//           <ArrowUp size={21} strokeWidth={2.2} />
//         </motion.button>
//       )}
//     </AnimatePresence>
//   );
// }
