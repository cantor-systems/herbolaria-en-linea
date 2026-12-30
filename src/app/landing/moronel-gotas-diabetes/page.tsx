import { publicContent, publicEnabled } from '../publicContent';
import { notFound } from 'next/navigation';
import { loadPrivateDraft, renderReview, reviewMetadata } from '../moronel-te-diabetes/privateReview';
import styles from './drops.module.css';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const metadata = publicEnabled('drops')
  ? { ...reviewMetadata, title: 'Moronel Gotas' }
  : reviewMetadata;

export default async function MoronelDropsReviewPage() {
  if (publicEnabled('drops')) {
    return <div className={styles.drops}>{renderReview(publicContent('drops'))}</div>;
  }

  const draft = await loadPrivateDraft(
    'C:/dev/herbolaria-design/HEL-LP02',
    '47d9969b922c6892bc04d6c5953976c034dbc1fd43442692f289ad8bc381aa41',
  );
  const start = draft.indexOf('<header>');
  const end = draft.indexOf('<dialog id="preview-dialog">');
  if (start < 0 || end <= start) notFound();

  // Retain the v3 labels and let Review supply the shared commercial icons.
  const html = draft.slice(start, end)
    .replace(/(<button [^>]+>)<svg[\s\S]*?<\/svg><span>([^<]+)<\/span><\/button>/g, '$1$2</button>')
    .replaceAll('data-action="tienda"', 'data-action="carrito"')
    .replace('data-product="Asesoría Moronel Gotas"', 'data-product="Moronel"')
    .replace('assets/hero.webp', '/landing/moronel/gotas/hero.webp')
    .replace('assets/detail.webp', '/landing/moronel/gotas/detail.webp')
    .replace('assets/herb.webp', '/landing/moronel/herb.webp')
    .replace('assets/tea.png', '/landing/moronel/products/moronel-te-240g-1x1.webp')
    .replace('assets/drops.webp', '/landing/moronel/products/moronel-gotas-50ml-1x1.webp')
    .replace('assets/caps.jpg', '/landing/moronel/products/moronel-capsulas-60-1x1.webp')
    .replaceAll('$330', '{{drops}}')
    .replace('$255', '{{tea}}')
    .replace('$335', '{{caps}}');

  return <div className={styles.drops}>{renderReview(html)}</div>;
}
