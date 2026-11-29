import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type StatementProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  text: string;
};

export function Statement({ id, eyebrow, title, text }: StatementProps) {
  return (
    <section id={id} className="relative py-24 md:py-36">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <p className="mt-12 max-w-5xl font-display text-2xl font-medium leading-[1.35] tracking-[-0.02em] text-fg md:mt-16 md:text-[2.35rem] md:leading-[1.3]">
          {text}
        </p>
      </Container>
    </section>
  );
}
