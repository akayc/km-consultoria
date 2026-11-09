import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PulseLine } from "@/components/ui/PulseLine";

type ContactProps = {
  id?: string;
  title: string;
  description?: string;
  whatsapp?: string; // 5573999999999
  phone?: string;
  email?: string;
  address?: string;
};

export function Contact({
  id,
  title,
  description,
  whatsapp,
  phone,
  email,
  address,
}: ContactProps) {
  const phoneHref = phone ? `tel:+55${phone.replace(/\D/g, "")}` : undefined;

  return (
    <section id={id} className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink-grid [mask-image:radial-gradient(ellipse_at_30%_50%,black_10%,transparent_70%)]" />
      <div aria-hidden className="absolute -bottom-40 left-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px]" />
      <div aria-hidden className="absolute -top-32 right-0 -z-10 h-[24rem] w-[24rem] rounded-full bg-primary/30 blur-[120px]" />
      <PulseLine className="absolute inset-x-0 top-10 -z-10 h-20 w-full text-glow md:top-16" />

      <Container className="relative grid gap-14 md:grid-cols-[1.2fr_1fr] md:items-end">
        <Reveal>
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-6xl lg:text-7xl">{title}</h2>
          {description && <p className="mt-6 max-w-md text-base leading-relaxed text-white/75 md:text-lg">{description}</p>}
          {whatsapp && (
            <div className="mt-10">
              <WhatsAppButton phone={whatsapp} />
            </div>
          )}
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.04] text-sm backdrop-blur-sm md:text-base">
            {phone && (
              <li>
                <a href={phoneHref} className="flex items-center gap-4 p-6 transition-colors hover:bg-white/[0.04]">
                  <Phone className="h-5 w-5 shrink-0 text-glow" strokeWidth={1.5} />
                  {phone}
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="flex items-center gap-4 break-all p-6 transition-colors hover:bg-white/[0.04]">
                  <Mail className="h-5 w-5 shrink-0 text-glow" strokeWidth={1.5} />
                  {email}
                </a>
              </li>
            )}
            {address && (
              <li className="flex items-start gap-4 p-6">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-glow" strokeWidth={1.5} />
                <span className="text-white/85">{address}</span>
              </li>
            )}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
