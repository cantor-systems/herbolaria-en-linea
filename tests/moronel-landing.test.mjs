import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const landing = 'src/app/landing/moronel-te-diabetes';
const drops = 'src/app/landing/moronel-gotas-diabetes';
const reviewEnv = { NODE_ENV: 'development', HEL_LP01_LOCAL_REVIEW: '1' };
const denied = () => { throw new Error('Acceso denegado'); };

function load(file, dependencies = {}, env = {}) {
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    fileName: file,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  });
  const module = { exports: {} };
  vm.runInNewContext(outputText, {
    module, exports: module.exports, process: { env },
    require: name => {
      if (Object.hasOwn(dependencies, name)) return dependencies[name];
      throw new Error('Dependencia inesperada: ' + name);
    },
  });
  return module.exports;
}

function setup(env = reviewEnv, headers = { host: '127.0.0.1:3174' }) {
  const catalog = load('src/data/products.ts');
  const store = load('src/config/store.ts', {}, env);
  const commercial = load(landing + '/commercial.ts', {
    '@/data/products': catalog,
    '@/config/store': store,
  });
  let draftReads = 0;
  const shared = load(landing + '/privateReview.tsx', {
    'node:crypto': { createHash },
    'node:fs/promises': { readFile: async path => {
      draftReads++;
      return readFileSync(path);
    } },
    'node:path': { join },
    'next/font/local': () => ({ variable: '' }),
    'next/headers': { headers: async () => new Headers(headers) },
    'next/navigation': { notFound: denied },
    '@/lib/utils': { formatCurrency: cents => '$' + (cents / 100).toFixed(2) },
    './commercial': commercial,
    './Review': { Review: 'Review' },
    'react/jsx-runtime': { jsx: (type, props) => ({ type, props }) },
  }, env);
  const publicContentModule = load('src/app/landing/publicContent.ts', {
    './content/moronel-te': load('src/app/landing/content/moronel-te.ts', {
      './shared': load('src/app/landing/content/shared.ts'),
    }),
    './content/moronel-gotas': load('src/app/landing/content/moronel-gotas.ts', {
      './shared': load('src/app/landing/content/shared.ts'),
    }),
    './landingTemplate': load('src/app/landing/landingTemplate.ts'),
  }, env);
  const routeDeps = {
    '../publicContent': publicContentModule,
    'next/navigation': { notFound: denied },
    'react/jsx-runtime': { jsx: (type, props) => ({ type, props }) },
  };
  const page = load(landing + '/page.tsx', { ...routeDeps, './privateReview': shared }, env);
  const dropsPage = load(drops + '/page.tsx', {
    ...routeDeps,
    '../moronel-te-diabetes/privateReview': shared,
    './drops.module.css': {},
  }, env);
  return { page, dropsPage, get draftReads() { return draftReads; } };
}

async function render(env = reviewEnv) {
  const { page } = setup(env);
  assert.equal(page.metadata.robots.index, false);
  assert.equal(page.metadata.robots.follow, false);
  const { props } = await page.default();
  const html = props.children.props.dangerouslySetInnerHTML.__html;
  assert.doesNotMatch(html, /\{\{|<dialog|<script|<form|\son\w+=/i);
  return html;
}

test('Los cinco enlaces de compra apuntan exactamente a la tienda', async () => {
  const html = await render();
  const links = [...html.matchAll(/<a [^>]*data-action="carrito"[^>]*>[^<]+<\/a>/g)];
  assert.equal(links.length, 5);
  for (const [link] of links) {
    assert.match(link, /href="https:\/\/www\.herbolariaenlinea\.net\/tienda"/);
    assert.match(link, /referrerpolicy="no-referrer"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
  assert.equal(links.filter(([link]) => link.includes('Agregar al carrito')).length, 3);
  assert.equal(links.filter(([link]) => link.includes('Comprar en tienda')).length, 2);
});

test('Los seis enlaces de WhatsApp conservan el mensaje de cada producto y asesoría', async () => {
  const html = await render({ ...reviewEnv, NEXT_PUBLIC_WHATSAPP_NUMBER: '000' });
  const messages = {
    'Moronel Té': 'Hola, me interesa comprar Moronel Té de 240 g.\n¿Me pueden brindar información para realizar mi pedido?',
    'Moronel Gotas': 'Hola, me interesa comprar Moronel Gotas de 50 ml.\n¿Me pueden brindar información para realizar mi pedido?',
    'Moronel Cápsulas': 'Hola, me interesa comprar Moronel Cápsulas de 60 piezas.\n¿Me pueden brindar información para realizar mi pedido?',
    Moronel: 'Hola, me gustaría recibir información sobre las presentaciones de Moronel y cómo realizar mi pedido.',
  };
  const links = [...html.matchAll(/<a [^>]*data-action="whatsapp" data-product="([^"]+)" href="([^"]+)"[^>]*>/g)];
  assert.equal(links.length, 6);
  assert.deepEqual(links.map(link => link[1]), [
    'Moronel Té', 'Moronel Té', 'Moronel Gotas', 'Moronel Cápsulas', 'Moronel', 'Moronel Té',
  ]);
  for (const [link, label, href] of links) {
    assert.equal(href, 'https://wa.me/000?text=' + encodeURIComponent(messages[label]));
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
    assert.match(link, /referrerpolicy="no-referrer"/);
  }
  assert.doesNotMatch(html, /<button/);
});

test('Sin número configurado, WhatsApp permanece deshabilitado', async () => {
  const html = await render();
  assert.doesNotMatch(html, /wa\.me|<a [^>]*data-action="whatsapp"/);
  assert.equal(html.match(/<button [^>]*data-action="whatsapp"[^>]* disabled/g)?.length, 6);
});

test('La landing no invoca el carrito, el panel, eventos ni navegación automática', () => {
  for (const file of ['page.tsx', 'Review.tsx', 'commercial.ts']) {
    const source = readFileSync(landing + '/' + file, 'utf8');
    assert.doesNotMatch(source, /CartContext|DrawerCart|addToCart|localStorage|sessionStorage|analytics\.ts|trackAddToCart|purchase\(|window\.open|location\.|\.click\(|onClick|showModal|sendBeacon|fetch\(/);
  }
});

test('La guarda rechaza entornos, hosts y analítica fuera de revisión', async () => {
  for (const overrides of [
    { HEL_LP01_LOCAL_REVIEW: undefined }, { NODE_ENV: 'production' }, { VERCEL: '1' },
    { VERCEL_ENV: 'preview' }, { VERCEL_TARGET_ENV: 'production' },
    { NEXT_PUBLIC_GA_MEASUREMENT_ID: 'test' }, { NEXT_PUBLIC_CLARITY_PROJECT_ID: 'test' },
  ]) {
    const { page, dropsPage } = setup({ ...reviewEnv, ...overrides });
    await assert.rejects(page.default(), /Acceso denegado/);
    await assert.rejects(dropsPage.default(), /Acceso denegado/);
  }
  for (const host of ['example.invalid', '192.168.0.1']) {
    const { page, dropsPage } = setup(reviewEnv, { host });
    await assert.rejects(page.default(), /Acceso denegado/);
    await assert.rejects(dropsPage.default(), /Acceso denegado/);
  }
});

test('Gotas v3 conserva el texto visible, precios, fotografías y destinos comerciales', async () => {
  const { dropsPage } = setup({ ...reviewEnv, NEXT_PUBLIC_WHATSAPP_NUMBER: '000' });
  assert.equal(dropsPage.metadata.robots.index, false);
  assert.equal(dropsPage.metadata.robots.follow, false);
  const result = await dropsPage.default();
  const html = result.props.children.props.children.props.dangerouslySetInnerHTML.__html;
  const draft = readFileSync('C:/dev/herbolaria-design/HEL-LP02/review.html', 'utf8');
  const original = draft.slice(draft.indexOf('<header>'), draft.indexOf('<dialog'));
  const visible = text => text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  assert.ok(visible(html) === visible(original), 'El texto visible difiere del v3');
  assert.doesNotMatch(html, /\{\{|<dialog|<script|<button|<form|\son\w+=/i);
  assert.equal(html.match(/\$330 MXN/g)?.length, 2);
  const photos = [...html.matchAll(/<img src="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(photos, [
    '/landing/moronel/gotas/hero.webp', '/landing/moronel/herb.webp',
    '/landing/moronel/gotas/detail.webp', '/landing/moronel/products/moronel-te-240g-1x1.webp',
    '/landing/moronel/products/moronel-gotas-50ml-1x1.webp',
    '/landing/moronel/products/moronel-capsulas-60-1x1.webp',
  ]);
  for (const photo of photos) assert.ok(readFileSync('public' + photo).length);
  const links = [...html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>/g)];
  assert.equal(links.length, 11);
  const store = links.filter(([, href]) => href === 'https://www.herbolariaenlinea.net/tienda');
  assert.equal(store.length, 5);
  const whatsapp = links.filter(([, href]) => href.startsWith('https://wa.me/000?text='));
  assert.deepEqual(whatsapp.map(([, href]) => new URL(href).searchParams.get('text')), [
    'Moronel Gotas de 50 ml', 'Moronel Té de 240 g', 'Moronel Gotas de 50 ml',
    'Moronel Cápsulas de 60 piezas', null, 'Moronel Gotas de 50 ml',
  ].map(product => product
    ? `Hola, me interesa comprar ${product}.\n¿Me pueden brindar información para realizar mi pedido?`
    : 'Hola, me gustaría recibir información sobre las presentaciones de Moronel y cómo realizar mi pedido.'));
  for (const [link] of links) assert.match(link, /referrerpolicy="no-referrer"/);
});

test('Cada bandera habilita solo su ruta y ninguna versión pública lee archivos locales', async () => {
  const env = {
    NODE_ENV: 'production',
    NEXT_PUBLIC_WHATSAPP_NUMBER: '000',
    NEXT_PUBLIC_GA_MEASUREMENT_ID: 'test',
    NEXT_PUBLIC_CLARITY_PROJECT_ID: 'test',
  };
  for (const flags of [
    {}, { HEL_LP01_PUBLIC_ENABLED: '1' }, { HEL_LP02_PUBLIC_ENABLED: '1' },
    { HEL_LP01_PUBLIC_ENABLED: '1', HEL_LP02_PUBLIC_ENABLED: '1' },
    { HEL_LP01_PUBLIC_ENABLED: 'true', HEL_LP02_PUBLIC_ENABLED: '0' },
  ]) {
    const routes = setup({ ...env, ...flags });
    for (const [route, flag, price] of [
      [routes.page, 'HEL_LP01_PUBLIC_ENABLED', '$255 MXN'],
      [routes.dropsPage, 'HEL_LP02_PUBLIC_ENABLED', '$330 MXN'],
    ]) {
      if (flags[flag] !== '1') {
        await assert.rejects(route.default(), /Acceso denegado/);
        continue;
      }
      const result = await route.default();
      const review = route === routes.page ? result : result.props.children;
      const html = review.props.children.props.dangerouslySetInnerHTML.__html;
      assert.ok(html.includes(price));
      assert.doesNotMatch(html, /\{\{|<script|<dialog|<button|<form|\son\w+=/i);
      assert.equal(html.match(/<a [^>]*href="https:\/\/www\.herbolariaenlinea\.net\/tienda"/g)?.length, 5);
      assert.equal(html.match(/<a [^>]*href="https:\/\/wa\.me\/000\?text=/g)?.length, 6);
      assert.equal(html.match(/referrerpolicy="no-referrer"/g)?.length, 11);
      for (const [, photo] of html.matchAll(/<img src="([^"]+)"/g)) {
        assert.ok(readFileSync('public' + photo).length);
      }
      assert.equal(route.metadata.referrer, 'no-referrer');
      assert.equal(route.metadata.robots.index, false);
      assert.equal(route.metadata.robots.follow, false);
    }
    }
  const preview = setup({ ...env, HEL_LP01_PUBLIC_ENABLED: '1', HEL_LP02_PUBLIC_ENABLED: '1', VERCEL_ENV: 'preview' });
  await assert.rejects(preview.page.default(), /Acceso denegado/);
  await assert.rejects(preview.dropsPage.default(), /Acceso denegado/);
});

test('La versión pública conserva la composición completa y el copy responsable de ambas landings', async () => {
  const env = { NEXT_PUBLIC_WHATSAPP_NUMBER: '000' };
  const local = setup({ ...reviewEnv, ...env });
  const portable = setup({ ...env, NODE_ENV: 'production', HEL_LP01_PUBLIC_ENABLED: '1', HEL_LP02_PUBLIC_ENABLED: '1' });
  for (const key of ['page', 'dropsPage']) {
    const html = async routes => {
      const result = await routes[key].default();
      const review = key === 'page' ? result : result.props.children;
      return review.props.children.props.dangerouslySetInnerHTML.__html;
    };
    const draft = await html(local);
    const release = await html(portable);
    const links = content => content.match(/<a [^>]*>[^<]+<\/a>/g)
      .map(link => link.replace(/>\s+|\s+</g, match => match.trim()));
    assert.deepEqual(links(release), links(draft));
    const text = content => content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    for (const section of ['purchase', 'collection', 'closing']) {
      const extract = content => content.split('<section class="' + section + '">')[1].split('</section>')[0];
      assert.ok(text(extract(release)) === text(extract(draft)), 'Diferencia en ' + section);
    }
    const sections = html => [...html.matchAll(/<section class="([^"]+)">/g)].map(match => match[1]);
    assert.deepEqual(sections(draft), [
      'hero', 'wrap split identity', 'wrap benefits', 'purchase', 'faq',
      'prep', 'wrap precautions', 'collection', 'closing',
    ]);
    assert.equal(draft.match(/class="(?:card benefit|benefit card)"/g)?.length, 5);
    assert.equal(draft.match(/<article class="card">/g)?.length, 6);
    assert.deepEqual(sections(release), sections(draft));
    assert.equal(release.match(/class="card benefit"/g)?.length, 5);
    assert.equal(release.match(/<article class="card">/g)?.length, 6);
    assert.equal(release.match(/<svg /g)?.length, 5);
    const photos = html => [...html.matchAll(/<img src="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(photos(release), photos(draft));
    assert.equal(photos(release).length, 6);
    const ingredients = html => html.split('<h3>Ingredientes</h3>')[1].split('</p>')[0].trim();
    assert.ok(ingredients(release).length > 0);
    for (const block of ['subtitle', 'intro', 'steps', 'precautions']) {
      assert.match(release, new RegExp('class="[^"]*\\b' + block + '\\b'));
    }
    // El copy público no conserva afirmaciones terapéuticas ni dosis no respaldadas.
    assert.doesNotMatch(release, /diabetes|glucosa|cáncer|cancer|tumor|quimioterapia|creatinina|piedras|capacidad renal|problemas renales|terapéutic|medicinal|anticancer|tratamiento de|«|»|orgánic|15 g|primera toma|ayuno/i);
    assert.doesNotMatch(release, /\{\{|<script|<dialog|<form|\son\w+=/i);
    assert.match(release, /Contraindicaciones/);
    assert.match(release, /no sustituyen la orientación|profesional de salud/);
  }
});

test('La analítica se monta solo en la tienda y las landings rechazan transiciones parciales', async () => {
  const { NextRequest, NextResponse } = await import('next/server.js');
  const { proxy, config } = load('src/proxy.ts', { 'next/server': { NextResponse } }, { NODE_ENV: 'production' });
  assert.deepEqual(Array.from(config.matcher), ['/landing/moronel-te-diabetes', '/landing/moronel-gotas-diabetes']);
  for (const path of ['/landing/moronel-te-diabetes', '/landing/moronel-gotas-diabetes']) {
    const request = (headers, query = '') => proxy(new NextRequest('https://example.invalid' + path + query, { headers }));
    const response = request({ 'sec-fetch-dest': 'document' });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-security-policy'), /connect-src 'none'/);
    assert.doesNotMatch(response.headers.get('content-security-policy'), /https?:|unsafe-eval|\*/);
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
    assert.match(response.headers.get('cache-control'), /no-store/);
    assert.equal(request({ 'sec-fetch-dest': 'empty' }).status, 404);
    assert.equal(request({ rsc: '1' }).status, 404);
    assert.equal(request({}, '?_rsc=1').status, 404);
  }
  for (const path of [null, '/landing/moronel-te-diabetes', '/landing/moronel-gotas-diabetes', '/tienda']) {
    const { StoreAnalytics } = load('src/components/analytics/StoreAnalytics.tsx', {
      'next/navigation': { usePathname: () => path },
      '@next/third-parties/google': { GoogleAnalytics: 'GA' },
      './Clarity': { Clarity: 'Clarity' },
      'react/jsx-runtime': { jsx: type => type, jsxs: (_, props) => props.children },
    });
    const output = StoreAnalytics({ googleAnalyticsId: 'test', clarityProjectId: 'test' });
    if (path === '/tienda') assert.deepEqual([...output], ['GA', 'Clarity']);
    else assert.equal(output, null);
  }
});
