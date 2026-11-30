// Transitional UI migration: preserve the exact approved artwork and layout.
import { createHash } from 'node:crypto';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root = resolve(import.meta.dirname, '..');
const read = (p) => readFile(resolve(root, p), 'utf8');
const save = async (p, data) => { const file = resolve(root, p); await mkdir(dirname(file), { recursive:true }); await writeFile(file, data); };
const sha = (s) => createHash('sha256').update(s).digest('hex');
const source = await read('docs/ui/v1.0/offline.html');
assert.equal(sha(source), '776be0346f252ecf2085e317eacc3b30dffd737b35cd49b579d234b1b82d0254', 'Approved UI changed');
const scripts = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
assert.equal(scripts.length, 3);
const [trad, embedded, app] = scripts;
assert(embedded.startsWith('window.EX_ASSETS='));
const assets = JSON.parse(embedded.slice('window.EX_ASSETS='.length).trim().replace(/;$/, ''));
const css = source.match(/<style>([\s\S]*?)<\/style>/)?.[1]; assert(css);
const ids = ['shell-ex','db-ex','toolbox-ex','diff-ex','cdc-ex','office-ex','mail-ex','remote-ex','network-ex','battle-ex'];
const expected = [...ids,'network-core-ex','ex-zone','favicon-32','ex-dark','ex-light'].map(x=>x+'.png').sort();
assert.deepEqual(Object.keys(assets).sort(), expected);
for (const [name, uri] of Object.entries(assets)) {
  assert(/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(uri));
  await save('public/ui/assets/'+name, Buffer.from(uri.split(',')[1], 'base64'));
}
await save('public/ui/style.css', css);
await save('public/ui/traditional.js', trad);
const replace = (s, from, to) => { assert(s.includes(from), `Migration anchor missing: ${from.slice(0,80)}`); return s.replace(from,to); };
const routeHelpers = `function routePath(r,p,l){const prefix=l==='en'?'':'/'+l.toLowerCase();let tail=r==='home'?'':r==='product'?'products/'+p:r==='versions'?'products/'+p+'/versions':r+(p&&['downloads','docs'].includes(r)?'/'+p:'');return prefix+'/'+(tail?tail+'/':'')}
function rewriteLinks(html){return html.replace(/href="\\#(home|products|product|downloads|versions|docs|changelog|developers|about|preferences)(?:\\/([a-z0-9-]+))?"/g,(_m,r,p)=>'href="'+routePath(r,p,lang)+'"')}
`;
let runtime = app;
runtime = replace(runtime,"const asset=n=>window.EX_ASSETS?.[n]||('assets/'+n);","const asset=n=>'/ui/assets/'+n;\n"+routeHelpers);
runtime = replace(runtime,"let lang=store.get('ex-lang')||'en'","let lang=document.documentElement.lang||'en'");
runtime = replace(runtime,"document.title='EX Zone — '+(route==='home'?'Software ecosystem':route);",'');
runtime = replace(runtime,".innerHTML=header()+`<main id=\"main\" tabindex=\"-1\">${(views[route]||home)()}</main>`+footer()",".innerHTML=rewriteLinks(header()+`<main id=\"main\" tabindex=\"-1\">${(views[route]||home)()}</main>`+footer())");
runtime = replace(runtime,"let [r,p]=(location.hash.slice(1)||'home').split('/');","let r=document.documentElement.dataset.route||'home',p=document.documentElement.dataset.product||'db-ex';");
runtime = replace(runtime,"lang=v;store.set('ex-lang',lang)","if(!['en','zh-CN','zh-TW'].includes(v))return;store.set('ex-lang',v);window.location.assign(routePath(route,['product','versions','docs','downloads'].includes(route)?id:undefined,v));return");
runtime = replace(runtime,".innerHTML=catalogContent()",".innerHTML=rewriteLinks(catalogContent())");
runtime = replace(runtime,"window.addEventListener('hashchange',navigate);",'');
await save('public/ui/runtime.js', runtime);
const common = ['home','products','downloads','docs','changelog','developers','about','preferences'].map(route=>({route,product:'db-ex',suffix:route==='home'?'':route}));
const details = ids.flatMap(product=>[{route:'product',product,suffix:'products/'+product},{route:'versions',product,suffix:'products/'+product+'/versions'},{route:'downloads',product,suffix:'downloads/'+product},{route:'docs',product,suffix:'docs/'+product}]);
const all = [];
for (const lang of ['en','zh-CN','zh-TW']) for(const page of [...common,...details]) {
  const path = [lang==='en'?'':lang.toLowerCase(),page.suffix].filter(Boolean).join('/');
  const html = { lang, dataset:{route:page.route,product:page.product} }, appNode = {innerHTML:''};
  const win = {scrollTo(){},addEventListener(){}};
  const ctx = vm.createContext({window:win,document:{documentElement:html,getElementById:()=>appNode,addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:true,addEventListener(){}})});
  vm.runInContext(trad,ctx,{timeout:1000}); vm.runInContext(runtime,ctx,{timeout:1000});
  assert(appNode.innerHTML.includes('<main id="main"'), path);
  assert(!/href="#(?:home|products|product|downloads|versions|docs|changelog|developers|about|preferences)(?:\/|\")/.test(appNode.innerHTML),path);
  all.push({path,lang,route:page.route,product:page.product,markup:appNode.innerHTML});
}
const paths = new Set(all.map(p=>'/'+(p.path?p.path+'/':'')));
assert.equal(paths.size,all.length);
for(const p of all) for(const m of p.markup.matchAll(/href="(\/[^"#]*)"/g)) assert(paths.has(m[1]), `Broken internal link: ${p.path} -> ${m[1]}`);
await save('src/generated/pages.json',JSON.stringify(all));
console.log(`Verified approved UI SHA-256; extracted ${expected.length} original PNGs; rendered ${all.length} localized static route bodies; all internal links resolve.`);
