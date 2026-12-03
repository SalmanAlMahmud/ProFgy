"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export interface TestimonialsRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function TestimonialsReveal({
  children,
  className,
  delay = 0,
  y = 16,
}: TestimonialsRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      data-testimonials-reveal
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
