"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  /** deslocamento máximo da foto dentro da moldura, em % */
  strength?: number;
};

// Foto que se revela com uma "cortina" ao entrar e desliza levemente dentro
// da moldura conforme o scroll.
export function ParallaxImage({ src, alt, className, sizes, strength = 10 }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [`-${strength}%`, `${strength}%`]);

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: "inset(18% 12% 18% 12% round 1.5rem)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.5rem)", opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className={cn("relative overflow-hidden rounded-3xl bg-surface", className)}
    >
      <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes ?? "(min-width: 768px) 50vw, 100vw"} className="object-cover" />
      </motion.div>
    </motion.div>
  );
}
