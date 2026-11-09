import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
};

// Cabeçalho padrão das sections. O eyebrow é um rótulo discreto (sem caixa alta)
// marcado por um traço vermelho da marca.
export function SectionHeading({ eyebrow, title, description, dark, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-5 flex items-center gap-3 text-sm font-medium",
            dark ? "text-white/70" : "text-muted"
          )}
        >
          <span aria-hidden className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">{title}</h2>
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed md:text-lg", dark ? "text-white/70" : "text-muted")}>
          {description}
        </p>
      )}
    </div>
  );
}
