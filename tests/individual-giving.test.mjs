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
  assert.equal($('#giving-opportunities').length, 1);
});
