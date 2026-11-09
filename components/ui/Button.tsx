import { cn } from "@/lib/utils";
import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "ghost" | "light" | "outline-dark";
  className?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
};

const variants = {
  primary:
    "bg-primary text-primary-foreground shadow-[0_8px_18px_rgba(7,93,143,0.22)] hover:-translate-y-0.5 hover:bg-[#064f78] hover:shadow-[0_12px_24px_rgba(7,93,143,0.28)]",
  outline:
    "border border-border bg-white/70 text-fg hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white",
  ghost: "text-fg hover:bg-surface",
  // para fundos escuros (hero/contato)
  light:
    "bg-white text-ink shadow-[0_10px_30px_rgba(111,203,242,0.18)] hover:-translate-y-0.5 hover:bg-glow hover:shadow-[0_14px_36px_rgba(111,203,242,0.35)]",
  "outline-dark":
    "border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  onClick,
  target,
  rel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
