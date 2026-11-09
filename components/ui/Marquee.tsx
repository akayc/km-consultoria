import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
};

function MarqueeRow({ items, hidden = false }: { items: string[]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 whitespace-nowrap">
          {item}
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  );
}

// Faixa contínua de itens (CSS puro). Duplica a lista pra emendar o loop;
// a cópia fica aria-hidden pra leitor de tela não repetir.
// Com prefers-reduced-motion a animação para (regra global em globals.css).
export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className
      )}
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <MarqueeRow items={items} />
        <MarqueeRow items={items} hidden />
      </div>
    </div>
  );
}
