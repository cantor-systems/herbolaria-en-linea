// Only commercial copy belongs here. Private drafts are never a fallback.
export function publicEnabled(key: 'tea' | 'drops') {
  const flag = key === 'tea' ? process.env.HEL_LP01_PUBLIC_ENABLED : process.env.HEL_LP02_PUBLIC_ENABLED;
  return process.env.NODE_ENV === 'production' && flag === '1' &&
    (process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === 'production') &&
    (process.env.VERCEL_TARGET_ENV === undefined || process.env.VERCEL_TARGET_ENV === 'production');
}

const products = {
  tea: {
    name: 'Moronel Té',
    size: '240 g',
    hero: 'hero.png',
    alt: 'Bolsa de Moronel Té y taza de infusión',
    priceAnswer: 'La bolsa de Moronel Té de 240 gramos tiene un precio de {{tea}} MXN.',
    advisoryTitle: '¿Tienes dudas sobre Moronel?',
  },
  drops: {
    name: 'Moronel Gotas',
    size: '50 ml',
    hero: 'gotas/hero.webp',
    alt: 'Frasco Moronel Gotas HerbaZen y vaso de agua',
    priceAnswer: 'El frasco de Moronel Gotas de 50 ml tiene un precio de {{drops}} MXN.',
    advisoryTitle: '¿Tienes dudas sobre el Moronel Gotas?',
  },
} as const;

const cards = [
  ['tea', 'Moronel Té', '240 g · Hierba deshidratada', 'Para preparar infusiones.', 'moronel-te-240g-1x1.webp'],
  ['drops', 'Moronel Gotas', '50 ml · Extracto líquido', 'Una presentación líquida y práctica.', 'moronel-gotas-50ml-1x1.webp'],
  ['caps', 'Moronel Cápsulas', '60 cápsulas', 'Presentación encapsulada.', 'moronel-capsulas-60-1x1.webp'],
] as const;

export function publicContent(key: keyof typeof products) {
  const { name, size, hero, alt, priceAnswer, advisoryTitle } = products[key];
  return `
    <header>Herbolaria en Línea</header>
    <main>
      <section class="hero">
        <div class="wrap">
          <h1>${name}</h1>
          <img src="/landing/moronel/${hero}" alt="${alt}">
        </div>
      </section>
      <section class="purchase">
        <div class="wrap cta-grid">
          <div>
            <h2>Pide tu ${name} hoy.</h2>
            <p><b>Envíos a domicilio a todo México.</b><br>Compra segura y garantizada.<br>Paga en efectivo, por transferencia o con tarjeta vía Mercado Pago.</p>
          </div>
          <div>
            <strong>${name} HerbaZen · ${size}</strong>
            <div class="price">{{${key}}} MXN <small>· referencia</small></div>
            <div class="buttons">
              <button type="button" class="btn" data-action="carrito" data-product="${name}">Comprar en tienda →</button>
              <button type="button" class="btn outline" data-action="whatsapp" data-product="${name}">Pedir por WhatsApp</button>
            </div>
          </div>
        </div>
      </section>
      <section class="faq">
        <div class="wrap">
          <h2>Preguntas frecuentes</h2>
          <div class="faq-grid">
            <article class="card"><h3>¿Qué precio tiene?</h3><p>${priceAnswer}</p></article>
            <article class="card"><h3>¿En cuánto tiempo llega?</h3><p>El plazo estimado de entrega a domicilio es de 1 a 5 días hábiles.</p></article>
          </div>
        </div>
      </section>
      <section class="collection">
        <div class="wrap">
          <h2>Conoce otras presentaciones del Moronel</h2>
          <p>Elige la presentación que mejor se adapte a tu estilo de vida</p>
          <div class="product-grid">
            ${cards.map(([id, label, description, summary, photo]) => `
              <article class="product">
                <img src="/landing/moronel/products/${photo}" alt="${label}">
                <div class="product-info">
                  <h3>${label}</h3>
                  <strong class="size">${description}</strong>
                  <p>${summary}</p>
                  <div class="price">{{${id}}} <small>MXN · referencia</small></div>
                  <button type="button" class="btn" data-action="carrito" data-product="${label}">Agregar al carrito</button>
                  <button type="button" class="text-btn" data-action="whatsapp" data-product="${label}">Comprar por WhatsApp</button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
      <section class="closing">
        <div class="wrap cta-grid">
          <div>
            <h2>${advisoryTitle}</h2>
            <p>Nuestro equipo puede ayudarte con información del producto, presentaciones, preparación y pedidos.</p>
          </div>
          <button type="button" class="btn" data-action="whatsapp" data-product="Moronel">Habla con un asesor</button>
        </div>
      </section>
    </main>
    <footer class="wrap"><span>Herbolaria en Línea</span><small>herbolariaenlinea.net · Precios de referencia</small></footer>
    <div class="bottom">
      <div class="wrap">
        <strong>${name} · ${size}</strong>
        <div class="buttons">
          <button type="button" class="btn" data-action="carrito" data-product="${name}">Comprar en tienda</button>
          <button type="button" class="btn outline" data-action="whatsapp" data-product="${name}">Ordenar por WhatsApp</button>
        </div>
      </div>
    </div>
  `;
}
