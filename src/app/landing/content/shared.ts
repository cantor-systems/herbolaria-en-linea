import type { Presentation } from './types';

// Textos comunes a ambas landings.
export const sharedCopy = {
  purchaseLines: [
    'Envíos a domicilio a todo México.',
    'Compra segura y garantizada.',
    'Paga en efectivo, por transferencia o con tarjeta vía Mercado Pago.',
  ],
  purchase: { priceNote: '· referencia', storeButton: 'Comprar en tienda →', whatsappButton: 'Pedir por WhatsApp' },
  deliveryFaq: {
    question: '¿En cuánto tiempo llega?',
    answer: 'El plazo estimado de entrega a domicilio es de 1 a 5 días hábiles.',
  },
  consumptionTimeFaq: {
    question: '¿Cuánto tiempo debe tomarse?',
    answer: 'El tiempo de consumo varía de una persona a otra. Solicita asesoría sobre cómo tomarlo.',
  },
  contraindications: {
    title: 'Contraindicaciones',
    text: 'Evita durante embarazo y lactancia. No administrar a menores sin autorización médica. Si tienes enfermedad renal, restricción de potasio o tomas medicamentos, consulta antes de consumirlo.',
  },
  presentations: {
    title: 'Conoce otras presentaciones del Moronel',
    intro: 'Elige la presentación que mejor se adapte a tu estilo de vida',
    items: [
      { id: 'tea', name: 'Moronel Té', detail: '240 g · Hierba deshidratada', summary: 'Para preparar infusiones.' },
      { id: 'drops', name: 'Moronel Gotas', detail: '50 ml · Extracto líquido', summary: 'Una presentación líquida y práctica.' },
      { id: 'caps', name: 'Moronel Cápsulas', detail: '60 cápsulas', summary: 'Presentación encapsulada.' },
    ] satisfies Presentation[],
    addToCartButton: 'Comprar en tienda →',
    whatsappButton: 'Comprar por WhatsApp',
    priceNote: 'MXN · referencia',
  },
  footer: { brand: 'Herbolaria en Línea', note: 'herbolariaenlinea.net' },
  bottomBar: { storeButton: 'Comprar en tienda →', whatsappButton: 'Ordenar por WhatsApp' },
  advisoryText: 'Nuestro equipo te ayudará con información y asesoría del producto, presentaciones, preparación y pedidos.',
  advisoryButton: 'Habla con un asesor',
};
