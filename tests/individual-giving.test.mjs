import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { load } from 'cheerio';

test('individual giving offers verified card checkout alongside Venmo and checks', async () => {
  const $ = load(await readFile('dist/individual.html', 'utf8'));
  const panel = $('.layout-donation');
  const card = panel.find('a[href="https://www.paypal.com/donate/?hosted_button_id=A63YSBAVTBMXL"]');
  assert.equal(card.length, 1);
  assert.equal(card.text(), 'Donate by card or PayPal');
  assert.ok(panel.find('a[href="https://account.venmo.com/u/bighornbaseballclub"]').length);
  assert.match(panel.text(), /2 Cardiff Ct\./);
  assert.equal(panel.find('.check address strong').text(), 'Big Horn Baseball Club');
  assert.equal(panel.find('.check').text().match(/Big Horn Baseball Club/g)?.length, 1);
  assert.equal(panel.find('figure .qr-link + figcaption a').text(), '@BigHornbaseballclub');
  assert.deepEqual(panel.find('.payment-option h3').map((_, heading) => $(heading).text()).get(), ['Mail a check', 'Venmo', 'Card or PayPal']);
  assert.equal(panel.find('.card-option .paypal-mark').attr('src'), '/images/paypal-wordmark.png');
  assert.equal(panel.find('.card-option .card-mark svg').length, 1);
  assert.equal(panel.find('figure .qr-link').attr('href'), '/images/BigHornBaseballClubVenmo.png');
  assert.equal(panel.find('figure .qr-link img').attr('src'), '/images/BigHornBaseballClubVenmo.png');
  assert.equal($('#giving-opportunities').length, 1);
});
