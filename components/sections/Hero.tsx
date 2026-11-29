"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PulseLine } from "@/components/ui/PulseLine";

type HeroProps = {
  eyebrow?: string;
  title: string;
  /** trecho do título destacado em cor (precisa existir dentro de `title`) */
  highlight?: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: { src: string; srcSet: string; alt: string };
  badges?: string[];
  stats?: { value: string; label: string }[];
};

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({
  eyebrow,
  title,
  highlight,
  description,
  primaryCta,
  secondaryCta,
  image,
  badges,
  stats,
}: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // parallax: foto desce mais devagar que o texto, texto some ao sair
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.35]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  const hlStart = highlight ? title.indexOf(highlight) : -1;

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      {/* fundo: grade + brilhos da marca */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink-grid [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_75%)]" />
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-[120px]" />

      <PulseLine
        className="absolute inset-x-0 top-[58%] -z-10 h-24 w-full text-accent [mask-image:linear-gradient(to_right,transparent_35%,black_60%,black_85%,transparent)] md:top-[44%] md:h-32"
        delay={0.6}
      />

      <Container className="relative grid min-h-[100svh] items-end gap-4 pt-28 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-8 md:pb-10 md:pt-28">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 pb-4 md:pb-0">
          {eyebrow && (
            <p className="mb-5 text-sm font-medium text-white/70">{eyebrow}</p>
          )}

          <h1 className="text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl md:text-[3.4rem] lg:text-[4.1rem]">
            {highlight && hlStart >= 0 ? (
              <>
                {title.slice(0, hlStart)}
                <span className="text-glow">{highlight}</span>
                {title.slice(hlStart + highlight.length)}
              </>
            ) : title}
          </h1>

          <div>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{description}</p>

            {(primaryCta || secondaryCta) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {primaryCta && <Button href={primaryCta.href} variant="light">{primaryCta.label}</Button>}
                {secondaryCta && (
                  <Button href={secondaryCta.href} variant="outline-dark">
                    {secondaryCta.label}
                  </Button>
                )}
              </div>
            )}

            {badges && badges.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {badges.map((badge) => (
                  <span key={badge} className="flex items-center gap-2.5 text-sm text-white/70">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    {badge}
                  </span>
                ))}
              </div>
            )}

            {stats && stats.length > 0 && (
              <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-semibold tracking-tight md:text-3xl">{stat.value}</p>
                    <p className="mt-1 text-sm text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {image && (
          <div className="relative mx-auto h-[26rem] w-full max-w-md self-end sm:h-[32rem] md:h-[86svh] md:max-h-[44rem] md:max-w-none">
            <motion.div
              aria-hidden
              style={{ scale: glowScale }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, ease }}
              className="absolute bottom-[8%] left-1/2 h-[80%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(7,93,143,0.85),rgba(7,93,143,0.25)_60%,transparent)]"
            />
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease }}
              className="absolute right-[6%] top-[14%] h-20 w-20 rounded-full border-[8px] border-accent/80 md:h-28 md:w-28 md:border-[10px]"
            />
            <motion.div style={{ y: imageY }} className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element -- WebPs responsivos pré-gerados para o LCP. */}
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes="(min-width: 768px) min(40vw, 28rem), (min-width: 640px) 20rem, min(calc(100vw - 3rem), 16.5rem)"
                alt={image.alt}
                width={768}
                height={1216}
                fetchPriority="high"
                className="h-full w-full object-contain object-bottom md:drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
              />
            </motion.div>
            {/* funde a base da foto com o fundo */}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
          </div>
        )}
      </Container>
    </section>
  );
}
