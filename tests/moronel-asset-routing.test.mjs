import assert from 'node:assert/strict';
import { AsyncLocalStorage } from 'node:async_hooks';
import test from 'node:test';
import { NextRequest } from 'next/server.js';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const source = readFileSync(new URL('../src/proxy.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
const proxyModule = {};
new Function('exports', 'require', outputText)(proxyModule, createRequire(import.meta.url));
const { config, proxy } = proxyModule;

globalThis.AsyncLocalStorage ??= AsyncLocalStorage;
const { unstable_doesMiddlewareMatch } = await import('next/experimental/testing/server.js');

test('El proxy protege las páginas de Moronel y permite cargar sus fotografías', () => {
  const matches = (url, destination) => unstable_doesMiddlewareMatch({
    config, url, headers: { 'sec-fetch-dest': destination },
  });

  for (const path of ['/landing/moronel-te-diabetes', '/landing/moronel-gotas-diabetes']) {
    assert.equal(matches(path, 'document'), true);
    assert.equal(matches(path + '?_rsc=1', 'empty'), true);
    const url = 'https://example.invalid' + path;
    const response = proxy(new NextRequest(url, { headers: { 'sec-fetch-dest': 'document' } }));
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-security-policy'), /default-src 'none'/);
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
    assert.match(response.headers.get('cache-control'), /no-store/);
    assert.match(response.headers.get('x-robots-tag'), /noindex/);
    assert.equal(proxy(new NextRequest(url, { headers: { rsc: '1' } })).status, 404);
    assert.equal(proxy(new NextRequest(url, { headers: { 'sec-fetch-dest': 'empty' } })).status, 404);
    assert.equal(proxy(new NextRequest(url + '?_rsc=1')).status, 404);
  }

  for (const asset of [
    'hero.png', 'gotas/hero.webp', 'products/moronel-te-240g-1x1.webp',
    'products/moronel-gotas-50ml-1x1.webp', 'products/moronel-capsulas-60-1x1.webp',
  ]) {
    assert.equal(matches('/landing/moronel/' + asset, 'image'), false, asset);
  }
  assert.equal(matches('/tienda', 'document'), false);
});
