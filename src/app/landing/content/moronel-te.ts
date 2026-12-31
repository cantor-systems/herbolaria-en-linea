import { sharedCopy } from './shared';
import type { LandingCopy } from './types';

// Texto público de Moronel Té. Edite aquí; no requiere tocar componentes.
export const moronelTeCopy: LandingCopy = {
  key: 'tea',
  name: 'Moronel Té',
  size: '240 g',
  hero: {
    subtitle: 'Medicina tradicional mexicana para controlar la glucosa en la sangre',
    intro: [
      'El Moronel ayuda a reducir la glucosa de forma natural.',
      'Sus propiedades medicinales también ayudan a mejorar funciones renales, reducir la creatinina, desintoxicar la sangre, eliminar piedras en los riñones y mejorar la circulación',
    ],
    imageAlt: 'Bolsa de Moronel Té y taza de infusión',
  },
  identity: {
    title: '¿Qué es el Moronel Té?',
    description:
      'El Moronel Té es herbolaria tradicional mexicana. Es una planta medicinal originaria de Ensenada, México. Se ha usado por más de 300 años como remedio herbolario para padecimientos como la diabetes, los problemas renales y el cáncer',
    characteristicsTitle: '¿Qué propiedades tiene?',
    characteristics:
      'El Moronel tiene un potente antioxidante, muy benéfico para distintas enfermedades. Contiene propiedades antisépticas, diuréticas, expectorantes, hepatoprotectoras y antiinflamatorias. Sus propiedades desintoxicantes ayudan al cuerpo a fortalecer las defensas para combatir el cáncer.',
    ingredientsTitle: 'Ingredientes',
    ingredients:
      'El Moronel Té está elaborado con planta Moronel 100% natural, de origen orgánico y deshidratada, originaria de Ensenada, México. No contiene conservadores ni aditivos.',
  },
  highlights: {
    title: '¿Para qué sirve el Moronel?',
    intro:
      'Por sus propiedades, el Moronel se usa como apoyo natural en el tratamiento de la diabetes, el control natural de la glucosa, los problemas renales, la presión arterial, la prostatitis, la artritis y la intoxicación del hígado, así como para fortalecer las defensas.',
    cards: [
      { title: 'Diabetes', text: 'El té de Moronel ayuda a controlar y regular la glucosa en la sangre. Es muy benéfico para pacientes con diabetes tipo 2 y problemas renales.' },
      { title: 'Problemas renales', text: 'Ayuda a limpiar y mejorar la capacidad renal de los riñones, reducir la creatinina y desintoxicar la sangre. Además, ayuda a eliminar la retención de líquidos, aliviar la hinchazón de los pies y eliminar piedras en los riñones.»' },
      { title: 'Mejora la circulación', text: 'El Moronel es rico en antioxidantes, es antiinflamatorio y antibacteriano. Mejora el metabolismo, la circulación y la presión arterial, y reduce el riesgo de cálculos biliares.' },
      { title: 'Sistema inmunológico', text: 'Sus propiedades medicinales protegen las células del daño oxidativo, reducen la inflamación y fortalecen el sistema inmunológico para combatir el cáncer.' },
      { title: 'Anticancerígeno', text: 'Moronel apoya al cuerpo con propiedades anticancerígenas, ayudando a reducir tumores y aliviar los efectos secundarios de la quimioterapia.' },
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
      { question: '¿En cuánto tiempo llega?', answer: 'El plazo estimado de entrega a domicilio es de 1 a 5 días hábiles.' },
      sharedCopy.deliveryFaq,
      { question: '¿Cuánto tiempo dura la bolsa?', answer: 'La presentación de Moronel Té de 240 gramos tiene un rendimiento estimado de 30 días, dependiendo de la cantidad consumida.' },
      sharedCopy.deliveryFaq,
      { question: '¿Cuánto tiempo debe tomarse?', answer: 'El tiempo de consumo varía de una persona a otra. Pide asesoría sobre cómo tomarlo.' },
      sharedCopy.deliveryFaq,
      { question: '¿Sirve para la diabetes tipo 2?', answer: 'Sí, el Moronel ayuda a controlar la diabetes de forma natural, reduce la glucosa en la sangre, mejora la circulación y limpia los riñones' },
      sharedCopy.consumptionTimeFaq,
      { question: '¿El Moronel sirve para el cáncer?', answer: 'Sí, el Moronel ha demostrado, en diversos tipos de cáncer, ser de mucha ayuda como auxiliar para fortalecer las defensas y combatir tumores cancerígenos.' },
          ],
  },
  preparation: {
    eyebrow: 'PREPARACIÓN',
    title: '¿Cómo se prepara el Té de Moronel?',
    intro: 'El Té de Moronel se prepara como una infusión, puedes tomarlo caliente o frío, y como agua de uso diario.',
    imageAlt: 'Cómo se toma el moronel',
    steps: [
      { number: '01', title: 'Mide la hierba', text: 'Con dos dedos, toma dos puñitos de hierba, aproximadamente 15 gramos.' },
      { number: '02', title: 'Hierve el agua', text: 'Hierve aproximadamente 2 litros de agua.' },
      { number: '03', title: 'Prepara la infusión', text: 'Agrega la hierba, hierve 5 minutos a fuego lento y retira del fuego' },
      { number: '04', title: 'Reposa y sirve', text: 'Reposa 5 minutos y sirve. Puedes tomarlo caliente o frío.' },
    ],
  },
  usage: {
    consumptionTitle: '¿Cómo se toma el Té de Moronel?',
    consumption:
      'Toma 1 a 3 tazas al día, preferiblemente antes de los alimentos. La primera toma en ayuno. Solicita asesoría sobre la dosis para ti. No excedas la dosis recomendada.',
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
