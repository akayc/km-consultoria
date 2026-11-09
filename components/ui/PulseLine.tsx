"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// Traçado de batimento (ECG) decorativo. Desenha uma vez ao entrar na tela
// e depois um "pulso" de luz percorre a linha em loop.
const PATH =
  "M0 60 H700 L725 60 L740 38 L755 60 L780 60 L800 8 L822 112 L842 60 L870 60 L888 46 L906 60 H1200";

type PulseLineProps = {
  className?: string;
  delay?: number;
};

export function PulseLine({ className, delay = 0.2 }: PulseLineProps) {
  const reduce = useReducedMotion();

  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      fill="none"
      className={cn("pointer-events-none", className)}
    >
      <motion.path
        d={PATH}
        stroke="currentColor"
        strokeOpacity={0.35}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reduce ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, delay, ease: [0.65, 0, 0.35, 1] }}
      />
      {!reduce && (
        <motion.path
          d={PATH}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0.08, pathOffset: 0, opacity: 0 }}
          animate={{ pathOffset: [0, 0.92], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 3.2,
            delay: delay + 2.2,
            repeat: Infinity,
            repeatDelay: 1.2,
            ease: "easeInOut",
          }}
        />
      )}
    </svg>
  );
}
