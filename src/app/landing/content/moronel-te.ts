import { sharedCopy } from './shared';
import type { LandingCopy } from './types';

// Texto público de Moronel Té. Edite aquí; no requiere tocar componentes.
export const moronelTeCopy: LandingCopy = {
  key: 'tea',
  name: 'Moronel Té',
  size: '240 g',
  hero: {
    subtitle: 'Moronel 100% natural para tus infusiones',
    intro: [
      'El Moronel Té se elabora con planta Moronel deshidratada, originaria de Ensenada, México.',
      'Se presenta en bolsa de 240 g con cierre hermético, lista para preparar tus infusiones en casa.',
    ],
    imageAlt: 'Bolsa de Moronel Té y taza de infusión',
  },
  identity: {
    title: '¿Qué es el Moronel Té?',
    description:
      'El Moronel Té se elabora con la planta herbolaria Moronel, originaria de Ensenada, México. Es una planta de uso tradicional desde hace más de 300 años.',
    characteristicsTitle: '¿Qué características tiene?',
    characteristics:
      'Hierba deshidratada en bolsa de 240 g con cierre hermético, que ayuda a conservar el aroma y la frescura del producto. Una presentación pensada para quienes prefieren las infusiones naturales.',
    ingredientsTitle: 'Ingredientes',
    ingredients:
      'El Moronel Té está elaborado con planta Moronel 100% natural y deshidratada, originaria de Ensenada, México. No contiene conservadores ni aditivos.',
  },
  highlights: {
    title: '¿Qué debes saber del Moronel?',
    intro:
      'El Moronel es una planta herbolaria originaria de Ensenada, México, que se ofrece en presentaciones de té, gotas y cápsulas para que elijas la que mejor se adapte a tu rutina diaria.',
    cards: [
      { title: 'Infusión natural', text: 'Hierba de Moronel deshidratada para preparar infusiones en casa. Una opción para quienes prefieren las bebidas herbales naturales.' },
      { title: 'Origen', text: 'La planta Moronel es originaria de Ensenada, México. El Moronel Té se elabora con planta 100% natural y deshidratada, sin conservadores ni aditivos, y se ofrece bajo la marca HerbaZen.' },
      { title: 'Uso tradicional', text: 'El Moronel es una planta de uso tradicional en México desde hace más de 300 años. Hoy puedes conocerla en presentaciones de té, gotas y cápsulas.' },
      { title: 'Empaque', text: 'Bolsa de 240 g con cierre hermético que ayuda a conservar el aroma y la frescura de la hierba deshidratada.' },
      { title: 'Tres presentaciones', text: 'El Moronel está disponible en té de 240 g, gotas de 50 ml y cápsulas de 60 unidades. Elige la presentación que mejor se adapte a tu estilo de vida.' },
    ],
  },
  purchase: {
    title: 'Pide tu Moronel Té hoy.',
    lines: sharedCopy.purchaseLines,
    productLabel: 'Moronel Té HerbaZen · 240 g',
    ...sharedCopy.purchase,
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Qué precio tiene?', answer: 'La bolsa de Moronel Té de 240 gramos tiene un precio de {{tea}} MXN.' },
      sharedCopy.deliveryFaq,
      { question: '¿Qué contiene la bolsa?', answer: 'La bolsa contiene 240 gramos de hierba de Moronel deshidratada, en empaque con cierre hermético.' },
      sharedCopy.consumptionTimeFaq,
      { question: '¿De dónde es el Moronel?', answer: 'El Moronel es una planta originaria de Ensenada, México. El Moronel Té se elabora con planta Moronel 100% natural y deshidratada.' },
      { question: '¿Qué otras presentaciones existen?', answer: 'Además del té de 240 g, el Moronel está disponible en gotas de 50 ml y en cápsulas de 60 unidades. Puedes conocerlas más abajo en esta página.' },
    ],
  },
  preparation: {
    eyebrow: 'PREPARACIÓN',
    title: '¿Cómo se prepara el Moronel?',
    intro: 'Prepara una infusión con una cucharada sopera de hierba (5 gramos) por cada litro de agua.',
    imageAlt: 'Preparación de una infusión de Moronel',
    steps: [
      { number: '01', title: 'Mide la hierba', text: 'Una cucharada sopera (5 g) por cada litro de agua.' },
      { number: '02', title: 'Calienta el agua', text: 'Hierve 1 litro de agua.' },
      { number: '03', title: 'Prepara la infusión', text: 'Agrega la hierba, apaga el fuego y deja reposar 10 minutos.' },
      { number: '04', title: 'Cuela y sirve', text: 'Disfrútala caliente o como agua de tiempo.' },
    ],
  },
  usage: {
    consumptionTitle: '¿Cómo se toma?',
    consumption:
      'Consulta las indicaciones del envase. Si tienes alguna condición médica o recibes tratamiento, consulta a tu profesional de salud antes de consumirlo.',
    precautionsTitle: sharedCopy.contraindications.title,
    precautions: sharedCopy.contraindications.text,
  },
  presentations: sharedCopy.presentations,
  advisory: {
    title: '¿Tienes dudas sobre Moronel?',
    text: sharedCopy.advisoryText,
    button: sharedCopy.advisoryButton,
  },
  footer: sharedCopy.footer,
  bottomBar: sharedCopy.bottomBar,
};
