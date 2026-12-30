import { publicContent, publicEnabled } from '../publicContent';
import { notFound } from 'next/navigation';
import { loadPrivateDraft, renderReview, reviewMetadata } from './privateReview';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const metadata = publicEnabled('tea')
  ? { ...reviewMetadata, title: 'Moronel Té' }
  : reviewMetadata;

export default async function MoronelReviewPage() {
  if (publicEnabled('tea')) {
    return renderReview(publicContent('tea'));
  }

  const draft = await loadPrivateDraft(
    'C:/dev/herbolaria-design/HEL-LP01',
    'ec0ef12fd90b7851aa72ce3c20998e933d4439b85073f4d86d77f5afddb6b94d',
  );
  const start = draft.indexOf('<header>');
  const end = draft.indexOf('<aside class="review-note">');
  if (start < 0 || end <= start) notFound();

  const html = draft.slice(start, end)
    .replace(/<section class="closing">[\s\S]*?<\/section>/, `
      <section class="closing">
        <div class="wrap cta-grid">
          <div>
            <h2>¿Tienes dudas sobre Moronel?</h2>
            <p>Nuestro equipo puede ayudarte con información del producto, presentaciones, preparación y pedidos.</p>
          </div>
          <button type="button" class="btn" data-action="whatsapp" data-product="Moronel">
            Habla con un asesor
          </button>
        </div>
      </section>
    `)
    .replace('/landing/moronel/tea.png', '/landing/moronel/products/moronel-te-240g-1x1.webp')
    .replace('/landing/moronel/drops.webp', '/landing/moronel/products/moronel-gotas-50ml-1x1.webp')
    .replace('/landing/moronel/caps.jpg', '/landing/moronel/products/moronel-capsulas-60-1x1.webp');
  // Remove only paired editorial delimiters at paragraph boundaries.
  return renderReview(html.replace(/(<p(?:\s[^>]*)?>)«([^«»]*)»(<\/p>)/g, '$1$2$3'));
}
