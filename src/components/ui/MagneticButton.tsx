"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { type MouseEvent, type ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
}

export default function MagneticButton({
  children,
  className = "",
  strength = 0.25,
  onClick,
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 180,
    damping: 15,
    mass: 0.2,
  });

  const springY = useSpring(y, {
    stiffness: 180,
    damping: 15,
    mass: 0.2,
  });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();

    const relativeX = event.clientX - rect.left - rect.width / 2;

    const relativeY = event.clientY - rect.top - rect.height / 2;

    x.set(relativeX * strength);
    y.set(relativeY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sharedProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: {
      x: springX,
      y: springY,
    },
    whileTap: {
      scale: 0.96,
    },
    className,
  };

  if (href) {
    return (
      <motion.a {...sharedProps} href={href} target={target} rel={rel}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...sharedProps} type="button" onClick={onClick}>
      {children}
    </motion.button>
  );
}
