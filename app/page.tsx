import type { Metadata } from "next";
import { Heart, Compass, Target, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/Section";
import { Cards } from "@/components/sections/Cards";
import { TagList } from "@/components/sections/TagList";
import { Statement } from "@/components/sections/Statement";
import { RouteMap } from "@/components/sections/RouteMap";
import { Team } from "@/components/sections/Team";
import { Contact } from "@/components/sections/Contact";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { addressLabel, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [site.socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.socialImage],
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organizacao`,
  name: site.name,
  legalName: site.legalName,
  taxID: site.cnpj,
  url: site.url,
  description: site.description,
  logo: `${site.url}/images/logo.png`,
  telephone: `+${site.whatsapp}`,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.district}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: "BR",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Navbar
        logo={<Logo />}
        links={[
          { label: "Sobre", href: "#sobre" },
          { label: "Diferencial", href: "#diferencial" },
          { label: "Serviços", href: "#servicos" },
          { label: "Equipe", href: "#equipe" },
          { label: "Contato", href: "#contato" },
        ]}
        ctaLabel="Fale conosco"
        ctaHref="#contato"
      />

      <main>
        <Hero
          title="Unidades de saúde bem geridas, pacientes bem atendidos."
          highlight="pacientes bem atendidos."
          description="A KM Consultoria gerencia, organiza e coordena hospitais, policlínicas, PSF, UBS, CAPS e demais órgãos de saúde, públicos e privados — com profissionais qualificados e atendimento humanizado."
          primaryCta={{ label: "Falar no WhatsApp", href: `https://wa.me/${site.whatsapp}` }}
          secondaryCta={{ label: "Conhecer a KM", href: "#sobre" }}
          image={{
            src: "/images/karina-hero-768.webp",
            srcSet: "/images/karina-hero-384.webp 384w, /images/karina-hero-480.webp 480w, /images/karina-hero-768.webp 768w",
            alt: "Karina Michelle Oliveira, Diretora Executiva da KM Consultoria",
          }}
          badges={["Consultoria em Serviços Médicos e de Saúde desde 2017"]}
          stats={[
            { value: "3", label: "municípios atendidos na Bahia" },
            { value: "20+", label: "especialidades e serviços" },
            { value: "8+", label: "anos de atuação" },
          ]}
        />

        <Section id="sobre" eyebrow="Sobre nós" title="Quem é a KM Consultoria" split>
          <p>
            A KM Consultoria em Serviços Médicos e de Saúde é uma empresa que
            surgiu no intuito de fortalecer as atividades de apoio à saúde,
            em busca de melhorias na gestão, coordenação, organização e
            execução de serviços — preservando a qualidade da saúde dos
            municípios onde atua.
          </p>
          <p>
            Somos especialistas em gerenciar unidades de saúde, ofertando aos
            setores públicos e privados profissionais qualificados. Estamos
            no mercado desde 2017, atuando em municípios da Bahia.
          </p>
        </Section>

        <Statement
          id="diferencial"
          eyebrow="Nosso diferencial"
          title="Respostas rápidas e confiáveis para a gestão da saúde"
          text="O mundo contemporâneo exige dos profissionais de saúde respostas rápidas, confiáveis e soluções eficazes para os desafios do dia a dia. Desenvolvemos um trabalho eficiente e qualificado, com equipe de consultoria especializada e preparada para gerenciar, organizar e coordenar unidades de saúde — tais como hospitais, policlínicas, PSF, UBS, CAPS e demais órgãos onde se faz necessário o profissional de gestão qualificada."
        />

        <Cards
          eyebrow="Institucional"
          title="Propósito, visão, missão e valores"
          columns={2}
          decor
          layout="sticky"
          tone="surface"
          items={[
            {
              title: "Propósito",
              description:
                "Garantir um atendimento de qualidade, humanizado e eficiente para transformar vidas.",
              icon: Heart,
            },
            {
              title: "Visão",
              description:
                "Ser referência na gestão hospitalar, promovendo inovação e excelência na saúde.",
              icon: Compass,
            },
            {
              title: "Missão",
              description:
                "Oferecer soluções estratégicas para otimizar processos, melhorar a assistência e valorizar os profissionais da saúde.",
              icon: Target,
            },
            {
              title: "Valores",
              description:
                "Ética, respeito, eficiência, acolhimento e valorização do indivíduo como um todo, com compromisso pelo bem-estar dos pacientes.",
              icon: ShieldCheck,
            },
          ]}
        />

        <TagList
          id="servicos"
          eyebrow="Serviços"
          title="Terceirização e gestão de profissionais de saúde"
          description="Consultas e exames em diversas especialidades, com profissionais qualificados para atuação em unidades públicas e privadas."
          tone="dark"
          ticker
          groups={[
            {
              label: "Prestadores de serviços de saúde",
              description: "Equipe multidisciplinar disponibilizada para compor o quadro técnico da unidade contratante.",
              tags: [
                "Médico",
                "Enfermeiro",
                "Psicólogo",
                "Nutricionista",
                "Fisioterapeuta",
                "Fonoaudiólogo",
                "Odontologista",
                "Assistente social",
                "Bioquímicos",
                "Profissionais de apoio à saúde",
              ],
            },
            {
              label: "Especialidades médicas",
              description: "Cobertura ambulatorial e consultiva nas principais especialidades clínicas e cirúrgicas.",
              tags: [
                "Médico clínico",
                "Gastroenterologia",
                "Cirurgião geral",
                "Endocrinologia",
                "Cardiologista",
                "Psiquiatria",
                "Ortopedia",
                "Geriatria",
              ],
            },
            {
              label: "Serviços e exames",
              description: "Estrutura de apoio diagnóstico para consultas e acompanhamento clínico.",
              tags: ["Laboratório", "ECG — Eletrocardiograma", "EDA — Endoscopia", "USG — Ultrassonografia"],
            },
          ]}
        />

        <RouteMap
          id="cidades"
          eyebrow="Trajetória"
          title="Onde já atuamos"
          stops={[
            {
              title: "Capim Grosso",
              description: "Consultoria e prestação de serviços na UPA.",
            },
            {
              title: "Ourolândia",
              description:
                "Gerenciamento hospitalar, Atenção Básica e assistência social no Hospital Municipal e na Unidade de Saúde.",
            },
            {
              title: "Várzea Nova",
              description:
                "Serviços médicos, hospitalar, Atenção Básica e Centro de Doenças Respiratórias (Covid-19).",
            },
          ]}
        />

        <Section
          id="karina"
          eyebrow="Diretora Executiva"
          title="Karina Michelle Oliveira"
          image={{ src: "/images/karina-perfil.jpg", alt: "Karina Michelle Oliveira" }}
          imageSide="left"
        >
          <p>
            Enfermeira, Pós-graduada em Gestão Pública, com MBA em Gestão
            Hospitalar e Serviços de Saúde.
          </p>
          <p>
            Experiência profissional como Coordenadora Administrativa da
            Atenção Básica no Município de Riachão do Jacuípe, Diretora
            Administrativa do Hospital Municipal de Riachão do Jacuípe,
            Diretora do Hospital Municipal de Itiúba e Coordenadora da Atenção
            Básica.
          </p>
          <p>
            Foi também Responsável Técnica do Instituto Médico e Cirúrgico da
            Bahia (IMC), Assessora Técnica na Atenção à Saúde do Município de
            Piraí do Norte, Assessora Técnica na Atenção à Saúde de média e
            alta complexidade no Município de Ourolândia, Enfermeira
            plantonista no Hospital Municipal de Ourolândia e Coordenadora do
            Centro de Covid-19 do Município de Várzea Nova.
          </p>
          <p>
            Atualmente é Diretora Executiva da KM Consultoria em Serviços
            Médicos e de Saúde e Diretora da UPA Dr. João Oliveira, em
            Juazeiro.
          </p>
        </Section>

        <Team
          id="equipe"
          eyebrow="Equipe"
          title="Quem gerencia a KM Consultoria:"
          tone="surface"
          members={[
            {
              name: "Karina Michelle",
              role: "Enfermeira · Diretora Executiva",
              photo: {
                src: "/images/karina-perfil.jpg",
                alt: "Karina Michelle",
                position: "center 30%",
                zoom: 1.4,
              },
            },
            {
              name: "Marlla Katherine",
              role: "Médica Clínica",
              photo: { 
                src: "/images/marlla.jpg", 
                alt: "Marlla Katherine", 
                position: "center 60%"
              },
              bio: "Médica responsável pela atuação clínica da equipe, atuando diretamente no atendimento e acompanhamento dos pacientes junto às unidades de saúde atendidas pela KM Consultoria.",
            },
            {
              name: "Augusto Kayc",
              role: "Engenheiro da Computação · Coordenador do Sistema de Informação SUS",
              photo: {
                src: "/images/kaycprof.jpg",
                alt: "Augusto Kayc",
                position: "center 30%",
              },
              bio: "Responsável pela área de tecnologia da KM Consultoria. Atua como Coordenador do Sistema de Informação do SUS, à frente da infraestrutura digital, sistemas e ferramentas que dão suporte à operação da empresa.",
            },
          ]}
        />

        <Contact
          id="contato"
          title="Fale com a KM Consultoria"
          description="Atendimento a prefeituras, gestão pública e unidades de saúde. Resposta rápida pelo WhatsApp."
          whatsapp={site.whatsapp}
          phone={site.phone}
          email={site.email}
          address={addressLabel}
        />
      </main>

      <WhatsAppButton phone={site.whatsapp} floating />
    </>
  );
}
