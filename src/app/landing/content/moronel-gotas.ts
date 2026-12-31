import { sharedCopy } from './shared';
import type { LandingCopy } from './types';

// Texto público de Moronel Gotas. Edite aquí; no requiere tocar componentes.
export const moronelGotasCopy: LandingCopy = {
  key: 'drops',
  name: 'Moronel Gotas',
  size: '50 ml',
  hero: {
    subtitle: 'Medicina tradicional mexicana para controlar la glucosa en la sangre.',
    intro: [
      'El Moronel ayuda a reducir la glucosa de forma natural.',
      'Sus propiedades medicinales también ayudan a mejorar funciones renales, reducir la creatinina, desintoxicar la sangre, eliminar piedras en los riñones y mejorar la circulación.',
    ],
    imageAlt: 'Frasco Moronel Gotas y vaso de agua',
  },
  identity: {
    title: '¿Qué es el Moronel Gotas?',
    description:
      'El Moronel Gotas es herbolaria tradicional mexicana. Es un extracto de la planta medicinal Moronel. El Moronel se ha usado por más de 300 años como remedio herbolario para padecimientos como la diabetes, los problemas renales y el cáncer.',
    characteristicsTitle: '¿Qué propiedades tiene?',
    characteristics:
      'El Moronel Gotas tiene un potente antioxidante, muy benéfico para distintas enfermedades. Contiene propiedades antisépticas, diuréticas, expectorantes, hepatoprotectoras y antiinflamatorias. Sus propiedades desintoxicantes ayudan al cuerpo a fortalecer las defensas para combatir el cáncer.',
    ingredientsTitle: 'Ingredientes',
    ingredients:
      'El Moronel Gotas está elaborado con planta Moronel 100% natural, de origen orgánico, originaria de Ensenada, México. No contiene conservadores ni aditivos. (*Lonicera subspicata denudata*).',
  },
  highlights: {
    title: '¿Para qué sirve el Moronel Gotas?',
    intro:
      'Por sus propiedades, el Moronel Gotas se usa como apoyo natural en el tratamiento de la diabetes, el control natural de la glucosa, los problemas renales, la presión arterial, la prostatitis, la artritis y la intoxicación del hígado, así como para fortalecer las defensas.',
    cards: [
      { title: 'Diabetes', text: 'El Moronel Gotas ayuda a controlar y regular la glucosa en la sangre. Es muy benéfico para pacientes con diabetes tipo 2 y problemas renales.' },
      { title: 'Problemas renales', text: 'Ayuda a limpiar y mejorar la capacidad renal de los riñones, reducir la creatinina y desintoxicar la sangre. Además, ayuda a eliminar la retención de líquidos, aliviar la hinchazón de los pies y eliminar piedras en los riñones.' },
      { title: 'Mejora la circulación', text: 'El Moronel es rico en antioxidantes, es antiinflamatorio y antibacteriano. Mejora el metabolismo, la circulación y la presión arterial, y reduce el riesgo de cálculos biliares.' },
      { title: 'Sistema inmunológico', text: 'Sus propiedades medicinales protegen las células del daño oxidativo, reducen la inflamación y fortalecen el sistema inmunológico para combatir el cáncer.' },
      { title: 'Anticancerígeno', text: 'Moronel apoya al cuerpo con propiedades anticancerígenas, ayudando a reducir tumores y aliviar los efectos secundarios de la quimioterapia.' },
    ],
  },
  purchase: {
    title: 'Pide tu Moronel Gotas hoy.',
    lines: sharedCopy.purchaseLines,
    productLabel: 'Moronel Gotas · Frasco de50 ml',
    ...sharedCopy.purchase,
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Qué precio tiene?', answer: 'El frasco de Moronel Gotas de 50 ml tiene un precio de {{drops}} MXN.' },
      sharedCopy.deliveryFaq,
      { question: '¿En cuánto tiempo llega?', answer: 'El plazo estimado de entrega a domicilio es de 1 a 5 días hábiles.' },
      sharedCopy.consumptionTimeFaq,
      { question: '¿Cuánto tiempo dura el frasco de 50 ml?', answer: 'La presentación de Moronel Gotas de 50 ml tiene un rendimiento estimado de 30 días, dependiendo de la cantidad consumida.' },
      { question: '¿Cuánto tiempo debe tomarse?', answer: 'El tiempo de consumo varía de una persona a otra. Pide asesoría sobre cómo tomarlo.' },
      { question: '¿Sirve para la diabetes tipo 2?', answer: 'Sí, el Moronel ayuda a controlar la diabetes de forma natural, reduce la glucosa en la sangre, mejora la circulación y limpia los riñones.' },
      { question: '¿El Moronel sirve para el cáncer?', answer: 'Sí, el Moronel ha demostrado, en diversos tipos de cáncer, ser de mucha ayuda como auxiliar para fortalecer las defensas y combatir tumores cancerígenos.' },
    ],
  },
  preparation: {
    eyebrow: 'PREPARACIÓN',
    title: '¿Cómo se prepara el Moronel Gotas?',
    intro: 'Agrega de 15 a 20 gotas del extracto en un vaso de agua tibia (Aproximadamente 200 ml',
    imageAlt: 'Cómo se toma el moronel gotas',
    steps: [
      { number: '01', title: 'Cantidad de extracto', text: 'Coloca de15 a 20 gotas.' },
      { number: '02', title: 'Dilución', text: 'Diluye las gotas en un vaso de agua tibia (200ml).' },
      { number: '03', title: 'Preparación', text: 'Mezcla bien.' },
      { number: '04', title: 'Modo de consumo', text: 'Puedes tomarlo en vasos o como agua de uso diario.' },
    ],
  },
  usage: {
    consumptionTitle: '¿Cómo se toma el Moronel Gotas?',
    consumption:
      'Toma 1 a 3 tazas al día, preferiblemente antes de los alimentos. La primera toma en ayuno. Solicita asesoría sobre la dosis para ti. No excedas la dosis recomendada.',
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
