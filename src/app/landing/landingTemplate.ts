import type { LandingCopy } from './content/types';

// Composición visual aprobada (Botanical Editorial v2.0). No contiene copy:
// todo el texto proviene de los objetos en ./content y se escapa aquí.
const visuals = {
  tea: { hero: 'hero.png', preparation: 'preparation.png', closingInButtons: false },
  drops: { hero: 'gotas/hero.webp', preparation: 'gotas/detail.webp', closingInButtons: true },
} as const;

const productPhotos = {
  tea: 'moronel-te-240g-1x1.webp',
  drops: 'moronel-gotas-50ml-1x1.webp',
  caps: 'moronel-capsulas-60-1x1.webp',
} as const;

const icons = [
  ['#F6E8CA', '#9B631D', '<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z"/><path d="M8 15c0 2 1 3 2 4"/>'],
  ['#DCECF0', '#2E7085', '<path d="M8 3C2 2 1 9 2 13c1 5 4 7 7 4 2-2-1-4-1-6s3-1 3-4-1-4-3-4Z M16 3c6-1 7 6 6 10-1 5-4 7-7 4-2-2 1-4 1-6s-3-1-3-4 1-4 3-4Z M9 12c2 2 2 6 2 10M15 12c-2 2-2 6-2 10"/>'],
  ['#F7E0DA', '#B34E43', '<path d="M2 10C1 3 10 1 12 7c2-6 11-4 10 3-1 5-7 9-10 12-3-3-9-7-10-12Z M0 12h7l3-4 3 8 3-4h8"/>'],
  ['#E2ECDD', '#477A42', '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'],
  ['#EDE2F2', '#865796', '<path d="M5 22l7-10c4-5 5-8 2-10-2-2-7-1-6 3 1 4 8 11 11 17h-4L7 9C4 3 8 1 12 2c5-1 8 3 5 8L9 22Z"/>'],
] as const;

const escape = (text: string) => text
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  .replace(/\*([^*]+)\*/g, '<i>$1</i>');

const button = (cls: string, action: 'carrito' | 'whatsapp', product: string, label: string) =>
  `<button type="button" class="${cls}" data-action="${action}" data-product="${escape(product)}">${escape(label)}</button>`;

export function renderLanding(copy: LandingCopy) {
  const { key, name, size } = copy;
  const visual = visuals[key];
  const photo = (file: string) => `/landing/moronel/${file}`;
  const lines = copy.purchase.lines;
  const [first, ...rest] = lines;
  const advisory = button('btn', 'whatsapp', 'Moronel', copy.advisory.button);

  return `
<header>${escape(copy.footer.brand)}</header>
<main>
<section class="hero"><div class="wrap"><h1>${escape(name)}</h1><p class="subtitle">${escape(copy.hero.subtitle)}</p><img src="${photo(visual.hero)}" alt="${escape(copy.hero.imageAlt)}"><p class="intro">${copy.hero.intro.map(escape).join('<br><br>')}</p></div></section>
<section class="wrap split identity"><img src="${photo('herb.webp')}" alt="Hierba Moronel en un plato"><div><h2>${escape(copy.identity.title)}</h2><p>${escape(copy.identity.description)}</p><h3>${escape(copy.identity.characteristicsTitle)}</h3><p>${escape(copy.identity.characteristics)}</p><h3>${escape(copy.identity.ingredientsTitle)}</h3><p>${escape(copy.identity.ingredients)}</p></div></section>
<section class="wrap benefits"><h2>${escape(copy.highlights.title)}</h2><p>${escape(copy.highlights.intro)}</p><div class="benefit-grid">${copy.highlights.cards.map(({ title, text }, index) => {
    const [bg, fg, svg] = icons[index];
    return `<article class="card benefit"><h3><span class="pictogram" style="--icon-bg:${bg};--icon-fg:${fg}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${svg}</svg></span>${escape(title)}</h3><p>${escape(text)}</p></article>`;
  }).join('')}</div></section>
<section class="purchase"><div class="wrap cta-grid"><div><h2>${escape(copy.purchase.title)}</h2><p><b>${escape(first)}</b>${rest.map(line => `<br>${escape(line)}`).join('')}</p></div><div><strong>${escape(copy.purchase.productLabel)}</strong><div class="price">{{${key}}} MXN <small>${escape(copy.purchase.priceNote)}</small></div><div class="buttons">${button('btn', 'carrito', name, copy.purchase.storeButton)}${button('btn outline', 'whatsapp', name, copy.purchase.whatsappButton)}</div></div></div></section>
<section class="faq"><div class="wrap"><h2>${escape(copy.faq.title)}</h2><div class="faq-grid">${copy.faq.items.map(({ question, answer }) => `<article class="card"><h3>${escape(question)}</h3><p>${escape(answer)}</p></article>`).join('')}</div></div></section>
<section class="prep"><div class="wrap split"><img src="${photo(visual.preparation)}" alt="${escape(copy.preparation.imageAlt)}"><div><span class="eyebrow">${escape(copy.preparation.eyebrow)}</span><h2>${escape(copy.preparation.title)}</h2><p>${escape(copy.preparation.intro)}</p><div class="steps">${copy.preparation.steps.map(({ number, title, text }) => `<article><span>${escape(number)}</span><div><strong>${escape(title)}</strong><p>${escape(text)}</p></div></article>`).join('')}</div></div></div></section>
<section class="wrap precautions"><article><h2>${escape(copy.usage.consumptionTitle)}</h2><p>${escape(copy.usage.consumption)}</p></article><article><h2>${escape(copy.usage.precautionsTitle)}</h2><p>${escape(copy.usage.precautions)}</p></article></section>
<section class="collection"><div class="wrap"><h2>${escape(copy.presentations.title)}</h2><p>${escape(copy.presentations.intro)}</p><div class="product-grid">${copy.presentations.items.map(item => `<article class="product"><img src="${photo('products/' + productPhotos[item.id])}" alt="${escape(item.name)}"><div class="product-info"><h3>${escape(item.name)}</h3><strong class="size">${escape(item.detail)}</strong><p>${escape(item.summary)}</p><div class="price">{{${item.id}}} <small>${escape(copy.presentations.priceNote)}</small></div>${button('btn', 'carrito', item.name, copy.presentations.addToCartButton)}${button('text-btn', 'whatsapp', item.name, copy.presentations.whatsappButton)}</div></article>`).join('')}</div></div></section>
<section class="closing"><div class="wrap cta-grid"><div><h2>${escape(copy.advisory.title)}</h2><p>${escape(copy.advisory.text)}</p></div>${visual.closingInButtons ? `<div class="buttons">${advisory}</div>` : advisory}</div></section>
</main><footer class="wrap"><span>${escape(copy.footer.brand)}</span><small>${escape(copy.footer.note)}</small></footer>
<div class="bottom"><div class="wrap"><strong>${escape(name)} · ${escape(size)}</strong><div class="buttons">${button('btn', 'carrito', name, copy.bottomBar.storeButton)}${button('btn outline', 'whatsapp', name, copy.bottomBar.whatsappButton)}</div></div></div>`.trim();
}
