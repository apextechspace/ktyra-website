import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const routes = [...readFileSync('routes/web.php', 'utf8').matchAll(/Route::view\('([^']+)'/g)].map(m => m[1]);
const pages = new Map(routes.map(route => {
  const path = route === '/' ? route : route + '/';
  return [path, readFileSync('dist' + path + 'index.html', 'utf8')];
}));
assert.equal(pages.size, 10);
let checked = 0;
for (const [path, html] of pages) {
  assert.equal(html.match(/<h1>/g)?.length, 1, path);
  assert.ok(!/\{\{|@if\(|@endif|<x-/.test(html), path);
  for (const [, ref] of html.matchAll(/(?:href|src|poster|data-src)="([^"]+)"/g)) {
    if (ref.startsWith('mailto:') || ref.startsWith('tel:')) continue;
    const { pathname, hash, origin } = new URL(ref, 'https://example.org' + path);
    assert.equal(origin, 'https://example.org', ref);
    if (pathname.endsWith('/')) {
      assert.ok(pages.has(pathname), ref);
      if (hash) assert.ok(pages.get(pathname).includes('id="' + hash.slice(1) + '"'), ref);
    } else assert.ok(existsSync('dist' + pathname), ref);
    checked++;
  }
}
const phone = (process.env.KTYRA_PHONE ?? '2349077797626').replace(/[^0-9]/g,'');
const contact = pages.get('/contact/');
assert.equal(contact.includes('tel:'), Boolean(phone));
if (phone) assert.ok(contact.includes('href="tel:+' + phone + '"'));
console.log('Checked', pages.size, 'pages and', checked, 'internal references.');
