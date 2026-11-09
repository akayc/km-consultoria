import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";

export type CardItem = {
  title: string;
  description?: string;
  icon?: LucideIcon;
  photo?: { src: string; alt: string };
};

type CardsProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: CardItem[];
  columns?: 2 | 3 | 4;
  tone?: "default" | "surface";
  decor?: boolean; // blobs de gradiente + cards em glass, no lugar do fundo chapado
  /** "sticky": título preso à esquerda enquanto os cards rolam à direita (md+) */
  layout?: "grid" | "sticky";
};

const colClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

function Card({ item, decor, large }: { item: CardItem; decor: boolean; large?: boolean }) {
  const Icon = item.icon;
  return (
    <div
      className={cn(
        "group relative h-full overflow-hidden rounded-3xl border transition-[transform,box-shadow,background-color,border-color] duration-500 hover:-translate-y-1",
        large ? "p-8 md:p-10" : "p-6 md:p-7",
        decor
          ? "border-white/80 bg-white/70 backdrop-blur-md hover:bg-white hover:shadow-[0_24px_50px_rgba(12,34,50,0.10)]"
          : "border-border bg-bg hover:border-primary/25 hover:shadow-[0_18px_40px_rgba(12,34,50,0.08)]"
      )}
    >
      {/* brilho que acompanha o hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      {item.photo && (
        <div className="relative mb-4 aspect-square w-16 overflow-hidden rounded-full">
          <Image src={item.photo.src} alt={item.photo.alt} fill className="object-cover" />
        </div>
      )}
      {Icon && !item.photo && (
        <div className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-accent group-hover:text-white">
          <Icon className="h-5 w-5" strokeWidth={1.6} />
        </div>
      )}
      <h3 className={cn("relative font-semibold tracking-[-0.02em]", large ? "text-2xl md:text-3xl" : "text-xl")}>
        {item.title}
      </h3>
      {item.description && (
        <p className={cn("relative mt-3 leading-relaxed text-muted", large ? "text-base md:text-lg" : "text-sm md:text-base")}>
          {item.description}
        </p>
      )}
    </div>
  );
}

export function Cards({
  id,
  eyebrow,
  title,
  description,
  items,
  columns = 3,
  tone = "default",
  decor = false,
  layout = "grid",
}: CardsProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-clip py-24 md:py-32",
        tone === "surface" && "bg-surface",
        decor && "bg-dot-grid"
      )}
    >
      {decor && <Backdrop />}

      {layout === "sticky" ? (
        <Container className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <SectionHeading eyebrow={eyebrow} title={title} description={description} />
            </Reveal>
          </div>
          <div className="space-y-5 md:space-y-6">
            {items.map((item) => (
              <Reveal key={item.title} y={40}>
                <Card item={item} decor={decor} large />
              </Reveal>
            ))}
          </div>
        </Container>
      ) : (
        <Container>
          <Reveal>
            <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          </Reveal>

          <div className={cn("mt-14 grid grid-cols-1 gap-5 md:gap-6", colClasses[columns])}>
            {items.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i * 0.1, 0.5)}>
                <Card item={item} decor={decor} />
              </Reveal>
            ))}
          </div>
        </Container>
      )}
    </section>
  );
}
