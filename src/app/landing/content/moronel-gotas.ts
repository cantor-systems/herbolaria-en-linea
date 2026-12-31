import { sharedCopy } from './shared';
import type { LandingCopy } from './types';

// Texto público de Moronel Gotas. Edite aquí; no requiere tocar componentes.
export const moronelGotasCopy: LandingCopy = {
  key: 'drops',
  name: 'Moronel Gotas',
  size: '50 ml',
  hero: {
    subtitle: 'Extracto líquido de Moronel en frasco con gotero',
    intro: [
      'Moronel Gotas es un extracto líquido de la planta Moronel, originaria de Ensenada, México.',
      'Se presenta en frasco de 50 ml con gotero, una presentación líquida y práctica para tu día a día.',
    ],
    imageAlt: 'Frasco Moronel Gotas HerbaZen y vaso de agua',
  },
  identity: {
    title: '¿Qué es el Moronel?',
    description:
      'El Moronel es una planta herbolaria originaria de Ensenada, México. Es una planta de uso tradicional desde hace más de 300 años.',
    characteristicsTitle: '¿Qué características tiene?',
    characteristics:
      'Extracto líquido en frasco de vidrio ámbar de 50 ml con cuentagotas de precisión. Una presentación pensada para quienes prefieren la practicidad de un producto líquido.',
    ingredientsTitle: 'Ingredientes',
    ingredients:
      'Moronel Gotas es un extracto líquido de Moronel, en presentación de 50 ml con gotero. Extracto de planta Moronel (*Lonicera subspicata denudata*).',
  },
  highlights: {
    title: '¿Qué debes saber del Moronel?',
    intro:
      'El Moronel es una planta herbolaria originaria de Ensenada, México, que se ofrece en presentaciones de té, gotas y cápsulas para que elijas la que mejor se adapte a tu rutina diaria.',
    cards: [
      { title: 'Extracto líquido', text: 'Extracto de Moronel en frasco con gotero, para diluir en agua de forma sencilla. Una presentación líquida pensada para tu rutina diaria.' },
      { title: 'Origen', text: 'La planta Moronel (*Lonicera subspicata denudata*) es originaria de Ensenada, México. Moronel Gotas se elabora como extracto líquido de esta planta y se ofrece bajo la marca HerbaZen.' },
      { title: 'Uso tradicional', text: 'El Moronel es una planta de uso tradicional en México desde hace más de 300 años. Hoy puedes conocerla en presentaciones de té, gotas y cápsulas.' },
      { title: 'Frasco con gotero', text: 'Frasco de vidrio ámbar de 50 ml con cuentagotas de precisión, una presentación práctica para usar en casa.' },
      { title: 'Tres presentaciones', text: 'El Moronel está disponible en té de 240 g, gotas de 50 ml y cápsulas de 60 unidades. Elige la presentación que mejor se adapte a tu estilo de vida.' },
    ],
  },
  purchase: {
    title: 'Pide tu Moronel Gotas hoy.',
    lines: sharedCopy.purchaseLines,
    productLabel: 'Moronel Gotas HerbaZen · 50 ml',
    ...sharedCopy.purchase,
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Qué precio tiene?', answer: 'El frasco de Moronel Gotas de 50 ml tiene un precio de {{drops}} MXN.' },
      sharedCopy.deliveryFaq,
      { question: '¿Qué presentación tiene?', answer: 'Moronel Gotas se presenta en frasco de vidrio ámbar de 50 ml con cuentagotas de precisión.' },
      sharedCopy.consumptionTimeFaq,
      { question: '¿De dónde es el Moronel?', answer: 'El Moronel es una planta originaria de Ensenada, México. Moronel Gotas es un extracto líquido de esta planta.' },
      { question: '¿Qué otras presentaciones existen?', answer: 'Además de las gotas de 50 ml, el Moronel está disponible en té de 240 g y en cápsulas de 60 unidades. Puedes conocerlas más abajo en esta página.' },
    ],
  },
  preparation: {
    eyebrow: 'PREPARACIÓN',
    title: '¿Cómo se prepara el Moronel Gotas?',
    intro: 'La cantidad indicada en el material del producto es de 15 a 20 gotas en medio vaso de agua tibia.',
    imageAlt: 'Frasco y gotero de Moronel Gotas',
    steps: [
      { number: '01', title: 'Cantidad de extracto', text: '15 a 20 gotas.' },
      { number: '02', title: 'Dilución', text: 'Medio vaso de agua tibia.' },
      { number: '03', title: 'Preparación', text: 'Diluir las gotas en el agua y mezclar.' },
      { number: '04', title: 'Modo de consumo', text: 'Tomar 2 o 3 veces al día antes de los alimentos, o según las indicaciones del folleto adjunto.' },
    ],
  },
  usage: {
    consumptionTitle: '¿Cómo se toma?',
    consumption:
      'Consulta las indicaciones del envase. Si tienes alguna condición médica o recibes tratamiento, consulta a tu profesional de salud antes de consumirlo. Para información del producto, presentaciones y pedidos, puedes utilizar el botón de WhatsApp; nuestros asesores comerciales no sustituyen la orientación de un profesional de la salud.',
    precautionsTitle: sharedCopy.contraindications.title,
    precautions: sharedCopy.contraindications.text,
  },
  presentations: sharedCopy.presentations,
  advisory: {
    title: '¿Tienes dudas sobre el Moronel Gotas?',
    text: sharedCopy.advisoryText,
    button: sharedCopy.advisoryButton,
  },
  footer: sharedCopy.footer,
  bottomBar: sharedCopy.bottomBar,
};
