"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "motion/react";

import { cn } from "@/lib/utils";

export interface AnimatedCardProps extends HTMLMotionProps<"div"> {
  /** Disable the entrance animation. */
  disableEntrance?: boolean;
  /** Disable the hover lift effect. */
  disableHover?: boolean;
  /** Extra distance (px) the card rises on hover. Defaults to 6 (y: -6). */
  hoverY?: number;
  /** Delay (seconds) before the entrance animation starts. */
  delay?: number;
}

/**
 * AnimatedCard — client component built on `motion.div`.
 *
 * - Fade-in + rise on entrance (when scrolled into view).
 * - Floats up by `y: -6` on hover.
 */
export function AnimatedCard({
  className,
  children,
  disableEntrance = false,
  disableHover = false,
  hoverY = 6,
  delay = 0,
  ...props
}: AnimatedCardProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={disableEntrance ? false : { opacity: 0, y: 24 }}
      whileInView={disableEntrance ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      whileHover={disableHover ? undefined : { y: -hoverY }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedCard;
