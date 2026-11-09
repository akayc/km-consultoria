import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/ui/Marquee";
import { cn } from "@/lib/utils";

type TagGroup = { label: string; description?: string; tags: string[] };

type TagListProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  groups: TagGroup[];
  tone?: "default" | "surface" | "dark";
  /** faixa corrida no topo com todos os itens (true = usa as tags dos grupos) */
  ticker?: boolean;
};

export function TagList({
  id,
  eyebrow,
  title,
  description,
  groups,
  tone = "default",
  ticker = false,
}: TagListProps) {
  const dark = tone === "dark";
  const allTags = groups.flatMap((g) => g.tags);

  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-hidden py-24 md:py-32",
        tone === "surface" && "bg-surface",
        dark && "bg-ink text-white"
      )}
    >
      {dark && (
        <>
          <div aria-hidden className="absolute inset-0 -z-10 bg-ink-grid [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
          <div aria-hidden className="absolute -right-40 top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-primary/25 blur-[120px]" />
        </>
      )}

      {ticker && (
        <Marquee
          items={allTags}
          className={cn(
            "mb-20 border-y py-5 font-display text-2xl font-medium tracking-[-0.02em] md:mb-28 md:text-4xl",
            dark ? "border-white/10 text-white/85" : "border-border text-fg/80"
          )}
        />
      )}

      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} dark={dark} />
        </Reveal>

        <div className={cn("mt-16 divide-y border-y", dark ? "divide-white/10 border-white/10" : "divide-border border-border")}>
          {groups.map((group) => (
            <Reveal key={group.label}>
              <div className="group grid gap-6 py-10 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-12">
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{group.label}</h3>
                  {group.description && (
                    <p className={cn("mt-3 max-w-sm text-sm leading-relaxed md:text-base", dark ? "text-white/65" : "text-muted")}>
                      {group.description}
                    </p>
                  )}
                </div>
                <ul className="flex flex-wrap content-start gap-2.5">
                  {group.tags.map((tag) => (
                    <li
                      key={tag}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                        dark
                          ? "border-white/15 bg-white/[0.04] text-white/85 hover:border-glow/60 hover:bg-glow/10 hover:text-white"
                          : "border-border bg-bg text-fg/85 hover:border-primary/40 hover:text-fg"
                      )}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
