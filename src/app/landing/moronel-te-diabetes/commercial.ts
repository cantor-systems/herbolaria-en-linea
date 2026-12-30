import { getWhatsAppHref } from '@/config/store';
import { PRODUCTS } from '@/data/products';

export const presentations = [
  { key: 'tea', label: 'Moronel Té', size: '240 g', productId: 'prod-moronel-hierba', variantId: 'var-hierba-1' },
  { key: 'drops', label: 'Moronel Gotas', size: '50 ml', productId: 'prod-moronel-gotas', variantId: 'var-gotas-1' },
  { key: 'caps', label: 'Moronel Cápsulas', size: '60 piezas', productId: 'prod-moronel-capsulas', variantId: 'var-caps-1' },
] as const;

type Presentation = typeof presentations[number];

export function resolvePresentation(presentation: Presentation) {
  const product = PRODUCTS.find(item => item.id === presentation.productId);
  const variant = product?.variants.find(item => item.id === presentation.variantId);
  if (!product || !variant || !Number.isSafeInteger(variant.priceCents) || variant.priceCents < 0) {
    return null;
  }
  const available = product.status === 'active' &&
    product.stockStatus !== 'out_of_stock' && !variant.hiddenFromSelection;
  return { product, variant, available };
}

const storeHref = 'https://www.herbolariaenlinea.net/tienda';

function whatsappHref(label: string) {
  if (label === 'Moronel') {
    return getWhatsAppHref('Hola, me gustaría recibir información sobre las presentaciones de Moronel y cómo realizar mi pedido.');
  }
  const presentation = presentations.find(item => item.label === label);
  if (!presentation || !resolvePresentation(presentation)?.available) return null;
  return getWhatsAppHref(
    `Hola, me interesa comprar ${presentation.label} de ${presentation.size}.\n¿Me pueden brindar información para realizar mi pedido?`,
  );
}

// Only the verified draft's commercial buttons are eligible for conversion.
export function commercialLinks(html: string) {
  return html.replace(
    /<button (?:type="button" class="([^"]+)"|class="([^"]+)" type="button") data-action="(carrito|whatsapp)" data-product="([^"]+)"(?: \{\{\w+-state\}\})?>([^<]+)<\/button>/g,
    (_, buttonClass, textClass, action, label, text) => {
      const attributes = `class="${buttonClass ?? textClass}" data-action="${action}" data-product="${label}"`;
      const href = action === 'carrito' ? storeHref : whatsappHref(label);
      if (!href) {
        return `<button type="button" ${attributes} disabled title="WhatsApp no disponible">${text}</button>`;
      }
      const target = action === 'whatsapp' ? ' target="_blank"' : '';
      return `<a ${attributes} href="${href}" rel="noopener noreferrer" referrerpolicy="no-referrer"${target}>${text}</a>`;
    },
  );
}
