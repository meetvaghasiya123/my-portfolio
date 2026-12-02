"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface SectionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function SectionReveal({
  children,
  delay = 0,
  className = "",
}: SectionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: 35,
        filter: "blur(6px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        delay: shouldReduceMotion ? 0 : Math.max(0, delay),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

// "use client";

// import { motion, useReducedMotion } from "motion/react";
// import type { ReactNode } from "react";

// interface SectionRevealProps {
//   children: ReactNode;
//   delay?: number;
//   className?: string;
// }

// export default function SectionReveal({
//   children,
//   delay = 0,
//   className = "",
// }: SectionRevealProps) {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <motion.div
//       className={className}
//       initial={
//         shouldReduceMotion
//           ? false
//           : {
//               opacity: 0,
//               y: 35,
//               filter: "blur(6px)",
//             }
//       }
//       whileInView={{
//         opacity: 1,
//         y: 0,
//         filter: "blur(0px)",
//       }}
//       viewport={{
//         once: true,
//         amount: 0.12,
//       }}
//       transition={{
//         duration: shouldReduceMotion ? 0 : 0.8,
//         delay: shouldReduceMotion ? 0 : delay,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//     >
//       {children}
//     </motion.div>
//   );
// }
