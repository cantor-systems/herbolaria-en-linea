import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';
import vm from 'node:vm';

function loadTs(file) {
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    fileName: file,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  vm.runInNewContext(outputText, { module: mod, exports: mod.exports });
  return mod.exports;
}

const {
  isMetaPixelEligiblePath,
  isOfficialProductionHost,
  hasSensitiveContext,
  isValidMetaPixelId,
} = loadTs('src/components/analytics/metaPixelPolicy.ts');

test('Solo / y /tienda son elegibles; producto, categoria, salud, admin y formularios quedan excluidos', () => {
  for (const path of ['/', '/tienda', '/tienda/']) {
    assert.equal(isMetaPixelEligiblePath(path), true, path);
  }

  for (const path of [
    null,
    undefined,
    '',
    '/categoria/extractos-y-gotas',
    '/producto/moronel-gotas-50ml',
    '/landing',
    '/landing/moronel-te-diabetes',
    '/landing/moronel-gotas-diabetes',
    '/enfermedades/moronel-para-la-diabetes',
    '/enfermedades/moronel-para-el-cancer',
    '/conocer-moronel',
    '/conocer-moronel/moronel-te',
    '/blog',
    '/blog/moronel-usos-tradicionales',
    '/operaciones',
    '/operaciones/login',
    '/operaciones/pedidos',
    '/mi-cuenta',
    '/carrito',
    '/checkout',
    '/pedido/confirmacion',
    '/rastrear-pedido',
    '/contacto',
  ]) {
    assert.equal(isMetaPixelEligiblePath(path), false, String(path));
  }
});

test('Solo los dominios oficiales de produccion permiten activar el Pixel (rechaza Preview y localhost)', () => {
  assert.equal(isOfficialProductionHost('www.herbolariaenlinea.net'), true);
  assert.equal(isOfficialProductionHost('herbolariaenlinea.net'), true);
  assert.equal(isOfficialProductionHost('WWW.HERBOLARIAENLINEA.NET'), true);

  for (const host of [
    null,
    undefined,
    '',
    'herbolaria-en-linea-git-feat-hel-meta01.vercel.app',
    'herbolaria-en-linea.vercel.app',
    'localhost',
    '127.0.0.1',
    'example.invalid',
  ]) {
    assert.equal(isOfficialProductionHost(host), false, String(host));
  }
});

test('Rechaza activacion cuando URL, parametros o referrer revelan contexto sensible o PII', () => {
  assert.equal(hasSensitiveContext('', ''), false);
  assert.equal(hasSensitiveContext('?categoria=extractos-y-gotas', 'https://www.herbolariaenlinea.net/'), false);

  assert.equal(hasSensitiveContext('?q=moronel', ''), true);
  assert.equal(hasSensitiveContext('?tema=diabetes', ''), true);
  assert.equal(hasSensitiveContext('?email=user@example.invalid', ''), true);
  assert.equal(hasSensitiveContext('', 'https://www.herbolariaenlinea.net/landing/moronel-te-diabetes'), true);
  assert.equal(hasSensitiveContext('', 'https://www.herbolariaenlinea.net/enfermedades/moronel-para-el-cancer'), true);
  assert.equal(hasSensitiveContext('', 'https://www.herbolariaenlinea.net/checkout'), true);
  assert.equal(hasSensitiveContext('', 'https://www.google.com/search?q=tratamiento+glucosa'), true);
});

test('Valida unicamente IDs numericos de Meta Pixel', () => {
  assert.equal(isValidMetaPixelId('584513155492655'), true);
  assert.equal(isValidMetaPixelId(''), false);
  assert.equal(isValidMetaPixelId(undefined), false);
  assert.equal(isValidMetaPixelId('abc123'), false);
  assert.equal(isValidMetaPixelId('584513155492655;alert(1)'), false);
});

test('MetaPixel garantiza aislamiento en historial, revocacion y configuracion segura sin tocar StoreAnalytics', () => {
  const pixelSrc = readFileSync('src/components/analytics/MetaPixel.tsx', 'utf8');
  assert.match(pixelSrc, /fbq\.disablePushState\s*=\s*true/);
  assert.match(pixelSrc, /window\.fbq\('set',\s*'autoConfig',\s*false,\s*pixelId\)/);
  assert.match(pixelSrc, /window\.fbq\('init',\s*pixelId\)/);
  assert.match(pixelSrc, /isOfficialProductionHost/);
  assert.match(pixelSrc, /hasSensitiveContext/);
  assert.match(pixelSrc, /popstate/);
  assert.match(pixelSrc, /revokeMetaPixelConsent/);
  assert.match(pixelSrc, /window\.location\.replace/);
  assert.match(pixelSrc, /window\.location\.assign/);
  assert.doesNotMatch(pixelSrc, /Purchase|AddToCart|InitiateCheckout|ViewContent|Lead|CompleteRegistration/);

  const storeAnalyticsSrc = readFileSync('src/components/analytics/StoreAnalytics.tsx', 'utf8');
  assert.doesNotMatch(storeAnalyticsSrc, /MetaPixel|fbq|facebook/);
});
