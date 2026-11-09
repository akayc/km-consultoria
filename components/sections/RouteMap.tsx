"use client";

import { useRef } from "react";
import { MapPin } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Stop = { title: string; description: string };

type RouteMapProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  stops: Stop[];
};

// Trajetória: a linha que liga as paradas se "desenha" conforme o scroll
// (vertical no mobile, horizontal do md em diante).
export function RouteMap({ id, eyebrow, title, description, stops }: RouteMapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const progress = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <section id={id} className="relative py-24 md:py-32">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </Reveal>

        <div ref={ref} className="relative mt-16 md:mt-20">
          {/* trilho */}
          <div aria-hidden className="absolute left-5 top-2 h-[calc(100%-1rem)] w-px bg-border md:left-0 md:top-5 md:h-px md:w-full" />
          {/* preenchimento animado */}
          <motion.div
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute left-5 top-2 h-[calc(100%-1rem)] w-[2px] origin-top bg-gradient-to-b from-primary to-accent md:hidden"
          />
          <motion.div
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute left-0 top-5 hidden h-[2px] w-full origin-left bg-gradient-to-r from-primary to-accent md:block"
          />

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {stops.map((stop, i) => (
              <Reveal key={stop.title} delay={Math.min(i * 0.15, 0.6)}>
                <div className="relative pl-16 md:pl-0">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-bg text-primary shadow-[0_0_0_6px_var(--color-bg)] md:relative md:mb-8">
                    <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-primary/15 [animation-duration:2.4s]" />
                    <MapPin className="relative h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{stop.title}</h3>
                  <p className="mt-3 max-w-xs leading-relaxed text-muted">{stop.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
