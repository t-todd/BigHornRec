import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { load } from 'cheerio';

test('campaign route has the three verified giving options and working internal links', async () => {
  const $ = load(await readFile('dist/campaign.html', 'utf8'));
  assert.equal($('main h1').length, 1);
  assert.equal($('a[href="#give"]').length, 1);
  assert.equal($('#give').length, 1);
  assert.equal($('#give a[href="https://www.paypal.com/donate/?hosted_button_id=A63YSBAVTBMXL"]').text(), 'Give by card or PayPal');
  assert.equal($('#give a[href="https://account.venmo.com/u/bighornbaseballclub"]').text(), 'Give with Venmo');
  assert.match($('#give address').text(), /Big Horn Baseball Club.*2 Cardiff Ct\..*Sheridan, WY 82801/s);
  for (const href of $('main a[href^="/"]').map((_, el) => $(el).attr('href')).get()) {
    const url = new URL(href, 'https://bighornrec.org');
    const target = load(await readFile('dist' + url.pathname, 'utf8'));
    if (url.hash) assert.equal(target(url.hash).length, 1, href);
  }
  assert.ok((await stat('dist' + $('main figure img').attr('src'))).isFile());
});

test('campaign gift section explains the matching threshold without an old total', async () => {
  const $ = load(await readFile('dist/campaign.html', 'utf8'));
  const match = $('#give aside[aria-label="Matching opportunity"]');
  assert.equal(match.length, 1);
  assert.equal(match.next().attr('id'), 'give-title');
  assert.match(match.text(), /community gives \$150,000, it unlocks another \$150,000/);
  assert.doesNotMatch(match.text(), /committed total|foundation/i);
});
