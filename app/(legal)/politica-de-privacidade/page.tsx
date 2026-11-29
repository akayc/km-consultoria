import type { Metadata } from "next";
import { addressLabel, privacyPath, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Conheça os dados tratados pela KM Consultoria, as finalidades e como exercer seus direitos de privacidade.",
  alternates: { canonical: privacyPath },
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Política de privacidade</h1>

      <section>
        <h2>Quem é responsável pelos dados</h2>
        <p>
          A {site.legalName}, CNPJ {site.cnpj}, com sede em {addressLabel}, é a
          controladora dos dados pessoais tratados no funcionamento deste site e no
          atendimento comercial iniciado por ele.
        </p>
      </section>

      <section>
        <h2>Dados tratados e finalidades</h2>
        <p>
          Ao entrar em contato por e-mail ou WhatsApp, podemos receber seu nome,
          telefone ou e-mail e as informações que você incluir na mensagem. Usamos
          esses dados para responder, preparar propostas, dar andamento à contratação
          quando solicitada e manter o histórico necessário do atendimento. Evite
          enviar prontuários ou outros dados de saúde por esses canais comerciais.
        </p>
        <p>
          O serviço de hospedagem pode processar dados técnicos de acesso, como
          endereço IP e informações da requisição, para entregar o site, manter sua
          segurança e diagnosticar falhas. Usamos o Vercel Web Analytics para medir
          visitas de forma agregada, com informações como página visitada, origem da
          visita, tipo de dispositivo e localização aproximada. Essa medição funciona
          sem cookies de análise.
        </p>
        <p>
          Conforme a finalidade, o tratamento pode se basear em procedimentos
          preliminares solicitados por você, na execução de contrato, no cumprimento
          de obrigação legal ou em legítimo interesse para atendimento, segurança e
          melhoria do site, respeitados seus direitos.
        </p>
      </section>

      <section>
        <h2>Serviços externos e compartilhamento</h2>
        <p>
          Os dados podem ser processados por fornecedores de hospedagem, análise e
          comunicação para as finalidades descritas acima. Esses serviços podem
          operar fora do Brasil, com as salvaguardas aplicáveis previstas pela LGPD.
          Ao abrir um link para o WhatsApp ou outro site externo, o uso desse serviço
          também segue a política de privacidade do respectivo fornecedor.
        </p>
      </section>

      <section>
        <h2>Por quanto tempo mantemos os dados</h2>
        <p>
          Mantemos os dados de contato pelo tempo necessário para atender à sua
          solicitação ou gerir a relação contratual. A retenção pode se estender
          quando necessária para cumprir obrigações legais ou exercer direitos.
        </p>
      </section>

      <section>
        <h2>Seus direitos e nosso contato</h2>
        <p>
          Nos termos da LGPD, você pode solicitar confirmação do tratamento, acesso
          e correção dos dados, informações sobre compartilhamento, portabilidade,
          anonimização, bloqueio ou eliminação, conforme aplicável. Você também pode
          se opor ao tratamento quando cabível, revogar eventual consentimento e
          apresentar petição à Autoridade Nacional de Proteção de Dados.
        </p>
        <p>
          Para tirar dúvidas ou exercer esses direitos, escreva para{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </>
  );
}
