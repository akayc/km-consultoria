import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { User } from "lucide-react";

type Member = {
  name: string;
  role: string;
  bio?: string;
  photo?: { src: string; alt: string; position?: string; zoom?: number };
};

type TeamProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  members: Member[];
  tone?: "default" | "surface";
};

export function Team({ id, eyebrow, title, description, members, tone = "default" }: TeamProps) {
  return (
    <section id={id} className={cn("py-24 md:py-32", tone === "surface" && "bg-surface")}>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, i) => (
            <Reveal key={member.name} delay={Math.min(i * 0.12, 0.5)} y={36}>
              <article className="group h-full">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-3xl bg-primary/10">
                  {member.photo ? (
                    <div
                      className="absolute inset-0 scale-[var(--zoom)] transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[calc(var(--zoom)*1.06)]"
                      style={{ "--zoom": member.photo.zoom ?? 1 } as React.CSSProperties}
                    >
                      <Image
                        src={member.photo.src}
                        alt={member.photo.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        style={{ objectFit: "cover", objectPosition: member.photo.position ?? "center top" }}
                      />
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <User className="h-12 w-12 text-muted" strokeWidth={1.5} />
                    </div>
                  )}
                  {/* nome sobre a foto, com degradê */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent p-6 pt-20 text-white">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">{member.name}</h3>
                    <p className="mt-1 text-sm text-white/80">{member.role}</p>
                  </div>
                </div>
                {member.bio && (
                  <p className="mt-5 px-1 text-sm leading-relaxed text-fg/70 md:text-base">{member.bio}</p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
