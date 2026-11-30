import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const pages=JSON.parse(await readFile('src/generated/pages.json','utf8'));
for(const page of pages){
  const file='dist/'+(page.path?page.path+'/':'')+'index.html';
  const html=await readFile(file,'utf8');
  assert(html.includes('id="main"'),file);
  assert(html.includes('noindex,nofollow'),'Preview must not be indexed');
  assert(html.includes('/ui/style.css'),file);
}
console.log('Verified '+pages.length+' static HTML routes in dist.');

const index=JSON.parse(await readFile('dist/pagefind/pagefind-entry.json','utf8'));
assert(index.languages && Object.keys(index.languages).length >= 3, 'Expected three locale search indexes');
await readFile('dist/pagefind/pagefind.js');
console.log('Pagefind indexes:', Object.keys(index.languages).join(', '));
