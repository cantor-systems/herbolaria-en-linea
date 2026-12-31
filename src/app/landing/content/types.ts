// Estructura del texto público de cada landing. Solo texto plano:
// el HTML se escapa en landingTemplate.ts. Use *texto* para cursiva.
// Los marcadores {{tea}}, {{drops}} y {{caps}} se sustituyen por el precio del catálogo.
export type Card = { title: string; text: string };
export type Step = { number: string; title: string; text: string };
export type Faq = { question: string; answer: string };
export type Presentation = {
  id: 'tea' | 'drops' | 'caps';
  name: string;
  detail: string;
  summary: string;
};

export type LandingCopy = {
  key: 'tea' | 'drops';
  name: string;
  size: string;
  hero: { subtitle: string; intro: string[]; imageAlt: string };
  identity: {
    title: string;
    description: string;
    characteristicsTitle: string;
    characteristics: string;
    ingredientsTitle: string;
    ingredients: string;
  };
  highlights: { title: string; intro: string; cards: Card[] };
  purchase: { title: string; lines: string[]; productLabel: string; priceNote: string; storeButton: string; whatsappButton: string };
  faq: { title: string; items: Faq[] };
  preparation: { eyebrow: string; title: string; intro: string; steps: Step[]; imageAlt: string };
  usage: { consumptionTitle: string; consumption: string; precautionsTitle: string; precautions: string };
  presentations: {
    title: string;
    intro: string;
    items: Presentation[];
    addToCartButton: string;
    whatsappButton: string;
    priceNote: string;
  };
  advisory: { title: string; text: string; button: string };
  footer: { brand: string; note: string };
  bottomBar: { storeButton: string; whatsappButton: string };
};
