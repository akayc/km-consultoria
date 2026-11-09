"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type StatementProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  /** parágrafo longo exibido em corpo grande; as palavras "acendem" conforme o scroll */
  text: string;
};

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

export function Statement({ id, eyebrow, title, text }: StatementProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(/\s+/);

  return (
    <section id={id} className="relative py-24 md:py-36">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <p
          ref={ref}
          className="mt-12 max-w-5xl font-display text-2xl font-medium leading-[1.35] tracking-[-0.02em] text-fg md:mt-16 md:text-[2.35rem] md:leading-[1.3]"
        >
          {reduce
            ? text
            : words.map((w, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {w}
                </Word>
              ))}
        </p>
      </Container>
    </section>
  );
}
