import { moronelGotasCopy } from './content/moronel-gotas';
import { moronelTeCopy } from './content/moronel-te';
import { renderLanding } from './landingTemplate';

// Publicación controlada: solo el valor exacto "1" habilita cada ruta en producción.
export function publicEnabled(key: 'tea' | 'drops') {
  const flag = key === 'tea' ? process.env.HEL_LP01_PUBLIC_ENABLED : process.env.HEL_LP02_PUBLIC_ENABLED;
  return process.env.NODE_ENV === 'production' && flag === '1' &&
    (process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === 'production') &&
    (process.env.VERCEL_TARGET_ENV === undefined || process.env.VERCEL_TARGET_ENV === 'production');
}

// El texto editable vive en ./content; las versiones privadas nunca son respaldo.
export function publicContent(key: 'tea' | 'drops') {
  return renderLanding(key === 'tea' ? moronelTeCopy : moronelGotasCopy);
}
