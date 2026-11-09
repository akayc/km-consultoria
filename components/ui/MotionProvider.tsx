"use client";

import { MotionConfig } from "framer-motion";

// Faz todas as animações do framer-motion respeitarem prefers-reduced-motion.
// Efeitos ligados ao scroll (useScroll/useTransform) checam useReducedMotion por conta própria.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
