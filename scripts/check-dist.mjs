import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {metadata,canonical} from './site-meta.mjs';
const pages=JSON.parse(await readFile('src/generated/pages.json','utf8'));
for(const page of pages){
  const file='dist/'+(page.path?page.path+'/':'')+'index.html';
  const html=await readFile(file,'utf8');
  assert(html.includes('id="main"'),file);
  assert(html.includes('noindex,nofollow'),'Preview must not be indexed');
  assert(html.includes('/ui/style.css'),file);
  const meta=metadata(page);
  assert(html.includes('rel="canonical" href="'+meta.url+'"'),file+' canonical');
  for(const alt of meta.alternates)assert(html.includes('hreflang="'+alt.lang+'" href="'+alt.url+'"'),file+' alternate '+alt.lang);
  assert(html.includes('hreflang="x-default" href="'+canonical(page.path,'en')+'"'),file+' default language');
  assert(html.includes('property="og:title"'),file+' open graph');
  assert(html.includes('name="description"'),file+' description');

}
console.log('Verified '+pages.length+' static HTML routes in dist.');

const index=JSON.parse(await readFile('dist/pagefind/pagefind-entry.json','utf8'));
assert(index.languages && Object.keys(index.languages).length >= 3, 'Expected three locale search indexes');
await readFile('dist/pagefind/pagefind.js');
console.log('Pagefind indexes:', Object.keys(index.languages).join(', '));

const sitemap=await readFile('dist/sitemap.xml','utf8');
assert.equal((sitemap.match(/<loc>/g)||[]).length,pages.length,'sitemap URL count');
assert((await readFile('dist/robots.txt','utf8')).includes('Disallow: /'),'preview robots');
const headers=await readFile('dist/_headers','utf8');
assert(headers.includes('X-Robots-Tag: noindex, nofollow')&&headers.includes('Content-Security-Policy:'),'preview security headers');
assert((await readFile('dist/404.html','utf8')).includes('Page not found'),'404 page');
console.log('Canonical URLs, hreflang, metadata, sitemap, preview guards and 404 verified.');
