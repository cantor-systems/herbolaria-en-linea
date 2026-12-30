import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { commercialLinks, presentations, resolvePresentation } from './commercial';
import { formatCurrency } from '@/lib/utils';
import { Review } from './Review';

export const reviewMetadata: Metadata = {
  title: 'Revisión interna',
  referrer: 'no-referrer',
  robots: { index: false, follow: false, noarchive: true },
};

const dm = localFont({
  src: [
    { path: './dm.ttf', weight: '400' },
    { path: './dm-bold.ttf', weight: '700' },
  ],
  variable: '--dm',
  preload: false,
});
const fraunces = localFont({
  src: './fraunces.ttf',
  variable: '--fraunces',
  preload: false,
});

export async function loadPrivateDraft(directory: string, expectedHash: string) {
  if (
    process.env.NODE_ENV !== 'development' ||
    process.env.HEL_LP01_LOCAL_REVIEW !== '1' ||
    process.env.VERCEL !== undefined ||
    process.env.VERCEL_ENV !== undefined ||
    process.env.VERCEL_TARGET_ENV !== undefined ||
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
    process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
  ) notFound();

  const request = await headers();
  const host = request.get('host') ?? '';
  if (
    !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) ||
    request.has('forwarded') ||
    (request.has('x-forwarded-host') && request.get('x-forwarded-host') !== host) ||
    request.has('x-vercel-id')
  ) notFound();

  // El borrador local solo se admite si coincide con el HTML revisado.
  const file = await readFile(join(directory, 'review.html')).catch(() => null);
  if (
    !file ||
    createHash('sha256').update(file).digest('hex') !== expectedHash
  ) notFound();

  return file.toString('utf8');
}

export function renderReview(html: string) {
  for (const presentation of presentations) {
    const { key } = presentation;
    const selection = resolvePresentation(presentation);
    if (!selection) notFound();
    const { variant } = selection;
    const price = formatCurrency(variant.priceCents).replace(/\.00$/, '');
    html = html.replaceAll('{{' + key + '}}', price);
  }
  html = commercialLinks(html);
  return (
    <Review fonts={dm.variable + ' ' + fraunces.variable}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </Review>
  );
}
