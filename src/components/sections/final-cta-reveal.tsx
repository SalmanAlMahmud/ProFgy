"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export interface FinalCtaRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function FinalCtaReveal({
  children,
  className,
  delay = 0,
  y = 18,
}: FinalCtaRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      data-final-cta-reveal
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.65,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
