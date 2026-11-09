"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

type NavLink = { label: string; href: string };

type NavbarProps = {
  logo: React.ReactNode;
  links: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
};

export function Navbar({ logo, links, ctaLabel, ctaHref }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // marca o link da section que está no meio da tela (sections sem link no menu limpam o destaque)
  useEffect(() => {
    const hrefs = new Set(links.map((l) => l.href));
    const els = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const href = `#${e.target.id}`;
          setActive(hrefs.has(href) ? href : null);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [links]);

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-4 z-40 px-4">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "mx-auto flex h-16 w-full max-w-4xl items-center justify-between rounded-full border px-3 pl-5 transition-[background-color,box-shadow,border-color] duration-300",
            scrolled
              ? "border-border/60 bg-white/80 shadow-lg shadow-black/5 backdrop-blur-xl"
              : "border-white/30 bg-white/90 backdrop-blur-md"
          )}
        >
          <a href="#" aria-label="Início" className="text-base font-semibold text-fg">
            {logo}
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                  active === link.href ? "text-fg" : "text-fg/65 hover:text-fg"
                )}
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-surface"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </a>
            ))}
            {ctaLabel && ctaHref && (
              <Button href={ctaHref} className="ml-2 px-5 py-2.5">
                {ctaLabel}
              </Button>
            )}
          </nav>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-fg md:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-2 w-full max-w-4xl origin-top rounded-3xl border border-border/60 bg-white/95 p-6 shadow-lg backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-xl px-3 py-2.5 font-display text-lg",
                      active === link.href ? "bg-surface text-fg" : "text-fg/75"
                    )}
                  >
                    {link.label}
                  </a>
                ))}
                {ctaLabel && ctaHref && (
                  <Button href={ctaHref} className="mt-3 w-full">
                    {ctaLabel}
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
