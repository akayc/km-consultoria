import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { Backdrop } from "@/components/ui/Backdrop";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  image?: { src: string; alt: string };
  imageSide?: "left" | "right";
  tone?: "default" | "surface" | "primary";
  decor?: boolean; // blobs de gradiente + grid de pontos, no lugar do fundo cinza chapado
  /** sem imagem: título à esquerda, texto à direita (md+) */
  split?: boolean;
  /** conteúdo extra abaixo do texto (ex: destaques) */
  aside?: React.ReactNode;
};

const tones = {
  default: "bg-bg text-fg",
  surface: "bg-surface text-fg",
  primary: "bg-primary text-primary-foreground",
};

export function Section({
  id,
  eyebrow,
  title,
  children,
  image,
  imageSide = "right",
  tone = "default",
  decor = false,
  split = false,
  aside,
}: SectionProps) {
  const body = (
    <div className="max-w-xl space-y-5 text-base leading-relaxed opacity-85 md:text-lg">{children}</div>
  );

  return (
    <section
      id={id}
      className={cn("relative isolate overflow-clip py-24 md:py-32", tones[tone], decor && "bg-dot-grid")}
    >
      {decor && <Backdrop />}

      {image ? (
        <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* foto fica presa (sticky) enquanto o texto longo rola */}
          <div className={cn("md:sticky md:top-28 md:self-start", imageSide === "left" ? "md:order-1" : "md:order-2")}>
            <ParallaxImage src={image.src} alt={image.alt} className="aspect-[4/5] w-full" />
          </div>
          <div className={cn("md:py-8", imageSide === "left" ? "md:order-2" : "md:order-1")}>
            <Reveal>
              <SectionHeading eyebrow={eyebrow} title={title} />
            </Reveal>
            <Reveal delay={0.1} className="mt-8">
              {body}
            </Reveal>
            {aside && <div className="mt-10">{aside}</div>}
          </div>
        </Container>
      ) : (
        <Container className={cn(split && "grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16")}>
          <Reveal>
            <SectionHeading eyebrow={eyebrow} title={title} />
          </Reveal>
          <div className={cn(!split && "mt-8", split && "md:pt-12")}>
            <Reveal delay={0.1}>{body}</Reveal>
            {aside && <div className="mt-10">{aside}</div>}
          </div>
        </Container>
      )}
    </section>
  );
}
