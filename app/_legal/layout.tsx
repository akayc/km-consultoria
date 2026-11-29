import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function LegalLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="border-b border-border bg-bg py-12 md:py-20">
      <Container className="max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-primary underline underline-offset-4">
          Voltar ao início
        </Link>
        <article className="mt-8 space-y-8 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h1]:text-4xl [&_h1]:font-semibold [&_h1]:tracking-tight md:[&_h1]:text-5xl [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:leading-relaxed [&_p]:text-muted [&_p+p]:mt-3">
          {children}
        </article>
      </Container>
    </main>
  );
}
