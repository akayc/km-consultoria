import type { Metadata } from "next";
import Link from "next/link";
import { privacyPath, site, termsPath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Saiba como solicitar serviços da KM Consultoria e como funcionam propostas, prazos, cancelamentos e reembolsos.",
  alternates: { canonical: termsPath },
};

export default function TermsPage() {
  return (
    <>
      <h1>Termos de uso</h1>

      <section>
        <h2>Sobre o site e os serviços</h2>
        <p>
          Este é o site institucional da {site.legalName}, CNPJ {site.cnpj}.
          Apresentamos serviços de consultoria, gestão e coordenação de unidades e
          equipes de saúde para órgãos públicos e organizações privadas. O site
          oferece informações e canais para solicitar atendimento comercial e propostas.
        </p>
      </section>

      <section>
        <h2>Propostas, contratação e prazos</h2>
        <p>
          O envio de uma mensagem é um pedido de contato ou orçamento. Antes da
          contratação, a proposta ou o instrumento contratual apresenta os serviços,
          entregas, valores, condições de pagamento, responsabilidades e cronograma
          aplicáveis ao projeto. A execução segue as condições formalizadas pelas
          partes e a legislação aplicável.
        </p>
      </section>

      <section>
        <h2>Cancelamento e reembolso</h2>
        <p>
          Solicitações de cancelamento, reagendamento ou reembolso podem ser enviadas
          pelos canais abaixo. As condições e os prazos aplicáveis constam do
          instrumento de contratação e seguem a legislação. Quando o direito de
          arrependimento do Código de Defesa do Consumidor for aplicável à contratação
          fora do estabelecimento, o consumidor pode exercê-lo em até sete dias,
          contados da assinatura ou do recebimento do serviço, conforme o caso, com a
          devolução dos valores pagos nos termos da lei.
        </p>
        <p>
          Na contratação por meio eletrônico, o consumidor pode exercer esse direito
          pelo mesmo canal utilizado para contratar, além dos canais de atendimento a seguir.
        </p>
      </section>

      <section>
        <h2>Atendimento e privacidade</h2>
        <p>
          Fale com a KM Consultoria pelo e-mail <a href={`mailto:${site.email}`}>{site.email}</a>
          {" "}ou pelo <a href={`https://wa.me/${site.whatsapp}`}>WhatsApp {site.phone}</a>.
          O tratamento de dados é descrito na <Link href={privacyPath}>Política de privacidade</Link>.
        </p>
      </section>
    </>
  );
}
