export const site = {
  url: "https://kmconsultoria.businessnexum.com",
  name: "KM Consultoria",
  title: "KM Consultoria em Serviços Médicos e de Saúde",
  description:
    "Consultoria especializada em gestão, coordenação e execução de serviços de saúde para municípios e unidades públicas e privadas.",
  legalName: "KM Consultoria e Serviços em Saúde Ltda.",
  cnpj: "29.376.758/0001-00",
  whatsapp: "5575999845134",
  phone: "(75) 9 9984-5134",
  email: "karinaenfa20@gmail.com",
  address: {
    street: "Rua Mon Senhor, nº 380",
    district: "Planaltino",
    city: "Capim Grosso",
    state: "BA",
    postalCode: "44.695-000",
  },
  socialImage: {
    url: "/images/compartilhamento-km.jpg",
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: "KM Consultoria em Serviços Médicos e de Saúde, com retrato de Karina Michelle Oliveira",
  },
};

export const privacyPath = "/politica-de-privacidade";
export const termsPath = "/termos-de-uso";

const { street, district, city, state, postalCode } = site.address;

export const addressLabel = `${street}, ${district}, ${city} – ${state}, CEP ${postalCode}`;
