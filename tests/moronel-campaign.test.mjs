import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createCampaignSimulation } from '../src/app/landing/moronel-te-diabetes/campaignSimulation.ts';

const landing = 'src/app/landing/moronel-te-diabetes';
const read = file => readFileSync(file, 'utf8');

test('Una vista por presentación y visita, sin duplicar eventos de la tienda', () => {
  const session = createCampaignSimulation('M01');
  for (const [key, item_id] of [['tea', 'P01'], ['drops', 'P02'], ['caps', 'P03']]) {
    assert.deepEqual(session.viewItem(key), { event: 'view_item', campaign_id: 'M01', item_id });
    assert.equal(session.viewItem(key), null);
    assert.deepEqual(session.whatsappClick(key), { event: 'click_whatsapp', campaign_id: 'M01', item_id });
  }
  assert.deepEqual(session.whatsappClick('advisor'), {
    event: 'click_whatsapp', campaign_id: 'M01', placement: 'advisor',
  });
  assert.ok(createCampaignSimulation('M01').viewItem('tea'));
  assert.deepEqual(Object.keys(session), ['viewItem', 'whatsappClick']);
});

test('Rechaza parámetros libres, datos personales, URLs y claves ajenas al catálogo', () => {
  const session = createCampaignSimulation('M01');
  for (const input of [undefined, 'M02', 'M01?ref=private', 'https://example.invalid/', 'person@example.invalid',
    'texto libre', 'constructor', '__proto__', { campaign_id: 'M01' }]) {
    assert.equal(createCampaignSimulation(input).viewItem('tea'), null);
    assert.equal(createCampaignSimulation(input).whatsappClick('advisor'), null);
    assert.equal(session.viewItem(input), null);
    assert.equal(session.whatsappClick(input), null);
  }
});

test('La vista privada conserva la navegación directa y excluye la inicialización automática', () => {
  const route = read(landing + '/privateReview.tsx');
  assert.match(route, /html = commercialLinks\(html\)/);
  assert.match(route, /process\.env\.NEXT_PUBLIC_GA_MEASUREMENT_ID\s*\|\|\s*process\.env\.NEXT_PUBLIC_CLARITY_PROJECT_ID\s*\) notFound\(\)/);
  const layout = read('src/app/layout.tsx');
  assert.match(layout, /<StoreAnalytics /);
  const analytics = read('src/components/analytics/StoreAnalytics.tsx');
  assert.match(analytics, /googleAnalyticsId && <GoogleAnalytics/);
  assert.match(analytics, /<Clarity projectId=\{clarityProjectId\}/);
  assert.match(read('src/components/analytics/Clarity.tsx'), /if \(!projectId\) return null/);
  for (const file of ['page.tsx', 'privateReview.tsx', 'Review.tsx', 'commercial.ts', 'campaignSimulation.ts']) {
    assert.doesNotMatch(read(landing + '/' + file), /@\/lib\/analytics|\b(?:gtag|clarity|fbq|fetch|sendBeacon|dataLayer|localStorage|sessionStorage)\b/);
  }
});
