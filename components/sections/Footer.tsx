import Link from "next/link";
import { addressLabel, privacyPath, site, termsPath } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-bg py-10 text-sm leading-relaxed text-muted">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row">
          <div>
            <Link href="/" className="inline-flex text-fg">
              <Logo />
            </Link>
            <p className="mt-3 font-medium text-fg">{site.legalName}</p>
            <p>CNPJ {site.cnpj}</p>
            <p>{addressLabel}</p>
            <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-fg">
              {site.email}
            </a>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap items-start gap-x-6 gap-y-3">
            <Link href="/#contato" className="underline underline-offset-4 hover:text-fg">Contato</Link>
            <Link href={privacyPath} className="underline underline-offset-4 hover:text-fg">Política de privacidade</Link>
            <Link href={termsPath} className="underline underline-offset-4 hover:text-fg">Termos de uso</Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-border pt-5 pr-16 md:flex-row xl:pr-0">
          <p>© {new Date().getFullYear()} KM Consultoria. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por{" "}
            <a href="https://businessnexum.com" className="font-medium text-fg underline underline-offset-4 hover:text-primary">
              Nexum
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
