// Transitional UI migration: preserve the exact approved artwork and layout.
import { createHash } from 'node:crypto';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { PRODUCTS, REPOSITORY_MOVES, PRODUCT_NAMES } from './release-data.mjs';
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
const originalIds = ['shell-ex','db-ex','toolbox-ex','diff-ex','cdc-ex','office-ex','mail-ex','remote-ex','network-ex','battle-ex'];
const extra = JSON.parse(await read('data/additional-products.json'));
const ids = [...originalIds, ...extra.map(p=>p.id)];
assert.deepEqual(ids,PRODUCTS);
assert.equal(new Set(ids).size,ids.length);
const expected = [...originalIds,'network-core-ex','ex-zone','favicon-32','ex-dark','ex-light'].map(x=>x+'.png').sort();
assert.deepEqual(Object.keys(assets).sort(), expected);
for (const [name, uri] of Object.entries(assets)) {
  assert(/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(uri));
  await save('public/ui/assets/'+name, Buffer.from(uri.split(',')[1], 'base64'));
}
for (const p of extra) {
  assert(/^[a-z0-9-]+$/.test(p.id));
  assert(['productivity','developer','operations'].includes(p.cat));
  assert.equal(p.asset.path,p.id==='ex-vision'?'public/brand/v2.1/ex-vision.png':p.id==='ex-commander'?'public/brand/v2.7/ex-commander.png':'assets/ex-brand/products/'+p.id+'.png');
  const png=await readFile(resolve(root,p.asset.path));
  assert.equal(sha(png),p.asset.sha256,p.id+' brand source checksum mismatch');
  await save('public/ui/assets/'+p.id+'.png',png);
}
const evidence=JSON.parse(await read('data/product-evidence.json'));
for(const row of Object.values(evidence)){if(row.screenshot?.displayApproved===false)delete row.screenshot;}
assert.deepEqual(Object.keys(evidence).sort(), [...ids].sort());
for(const [id,row] of Object.entries(evidence)){
  assert(/^[0-9a-f]{40}$/.test(row.license.ref));
  assert(row.license.url.startsWith('https://github.com/xzcode/'+id+'/blob/'+row.license.ref+'/'));
  if(row.screenshot){
    const shot=row.screenshot;
    assert.equal(shot.file,'/screenshots/'+id+'.png');
    assert.equal(sha(await readFile(resolve(root,'public'+shot.file))),shot.sha256,'Screenshot checksum: '+id);
    assert(Number.isInteger(shot.width)&&Number.isInteger(shot.height)&&shot.width>0&&shot.height>0);
    assert([id,REPOSITORY_MOVES[id]||id].some(slug=>shot.source.startsWith('https://github.com/xzcode/'+slug+'/blob/')));
    assert.equal(shot.currentRelease,false);
  }
}
const brandV2=JSON.parse(await read('public/brand/v2.1/manifest.json'));
for(const [name,digest] of Object.entries(brandV2.files)){
 assert(/^[a-z0-9.-]+$/.test(name),name);
 assert.equal(sha(await readFile(resolve(root,'public/brand/v2.1',name))),digest,'V2 brand checksum '+name);
}
const masterV22=JSON.parse(await read('public/brand/v2.2/manifest.json'));
for(const [name,digest] of Object.entries(masterV22.files)){
 assert(/^[a-z0-9.-]+$/.test(name),name);
 assert.equal(sha(await readFile(resolve(root,'public/brand/v2.2',name))),digest,'V2.2 logo checksum '+name);
}
const diffV24=JSON.parse(await read('public/brand/v2.4/manifest.json'));
assert.equal(diffV24.product,'ex-diff');
assert.deepEqual(Object.keys(diffV24.files).sort(),['ex-diff.png','ex-diff.webp']);
for(const [name,digest] of Object.entries(diffV24.files)){
 assert.equal(sha(await readFile(resolve(root,'public/brand/v2.4',name))),digest,'EX Diff V2.4 checksum '+name);
}
const officeV25=JSON.parse(await read('public/brand/v2.5/manifest.json'));
assert.deepEqual(Object.keys(officeV25.files).sort(),['ex-doc.png','ex-doc.webp','ex-ppt.png','ex-ppt.webp','ex-xls.png','ex-xls.webp']);
for(const [name,digest] of Object.entries(officeV25.files)){
 assert.equal(sha(await readFile(resolve(root,'public/brand/v2.5',name))),digest,'Office V2.5 checksum '+name);
}
const remoteV26=JSON.parse(await read('public/brand/v2.6/manifest.json'));
assert.equal(remoteV26.product,'ex-remote');
assert.deepEqual(Object.keys(remoteV26.files).sort(),['ex-remote.png','ex-remote.webp']);
for(const [name,digest] of Object.entries(remoteV26.files)){
 assert.equal(sha(await readFile(resolve(root,'public/brand/v2.6',name))),digest,'EX Remote V2.6 checksum '+name);
}
const commanderV27=JSON.parse(await read('public/brand/v2.7/manifest.json'));
assert.equal(commanderV27.product,'ex-commander');
assert.deepEqual(Object.keys(commanderV27.files).sort(),['ex-commander.png','ex-commander.webp']);
for(const [name,digest] of Object.entries(commanderV27.files)){
 assert.equal(sha(await readFile(resolve(root,'public/brand/v2.7',name))),digest,'EX Commander V2.7 checksum '+name);
}
await save('public/ui/style.css', css+'\n'+await read('scripts/ui-v2.css')+'\n'+await read('scripts/ui-bright.css'));
await save('public/ui/traditional.js', trad);
const replace = (s, from, to) => { assert(s.includes(from), `Migration anchor missing: ${from.slice(0,80)}`); return s.replace(from,to); };
const routeHelpers = `function routePath(r,p,l){const prefix=l==='en'?'':'/'+l.toLowerCase();let tail=r==='home'?'':r==='product'?'products/'+p:r==='versions'?'products/'+p+'/versions':r+(p&&['downloads','docs'].includes(r)?'/'+p:'');return prefix+'/'+(tail?tail+'/':'')}
function rewriteLinks(html){return html.replace(/href="\\#(home|products|product|downloads|versions|docs|changelog|blog|search|developers|about|preferences|privacy|licenses|terms)(?:\\/([a-z0-9-]+))?"/g,(_m,r,p)=>'href="'+routePath(r,p,lang)+'"')}
`;
const releaseSnapshot=JSON.parse(await read('data/releases.json'));
assert.equal(releaseSnapshot.schema,1);
assert.deepEqual(Object.keys(releaseSnapshot.products).sort(), [...ids].sort());
const latest=Object.fromEntries(ids.flatMap(id=>{const p=releaseSnapshot.products[id];const r=p.releases.find(x=>!x.pre&&x.tag===p.stableTag);return r?[[id,r]]:[]}));
const history=ids.flatMap(id=>releaseSnapshot.products[id].releases).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
// Rename only the prototype display text before inserting live release records.
let namedApp=app;
for (const [id,name] of Object.entries(PRODUCT_NAMES)) {
  const legacy=id==='execvori-ex'?'Execvori EX':name.slice(3)+' EX';
  namedApp=namedApp.replaceAll(legacy,name);
}
let runtime = namedApp.replace(/^const latest=.*$/m,'const latest='+JSON.stringify(latest)+';').replace(/^const history=.*$/m,'const history='+JSON.stringify(history)+';');
const extraTuples=extra.map(({id,name,cat,en,zh,long,longzh})=>[id,name,cat,en,zh,long,longzh]);
runtime=replace(runtime,'].map(([id,name,cat,en,zh,long,longzh])',','+extraTuples.map(x=>JSON.stringify(x)).join(',\n')+'\n].map(([id,name,cat,en,zh,long,longzh])');
runtime = replace(runtime,"[products[1],products[0]].map(releaseCard)","products.filter(p=>latest[p.id]).sort((a,b)=>latest[b.id].publishedAt.localeCompare(latest[a.id].publishedAt)).slice(0,2).map(releaseCard)");
runtime = replace(runtime,"Official GitHub snapshot from 30 November 2026.","GitHub release snapshot, checked "+releaseSnapshot.checkedAt+".");
runtime = replace(runtime,"2026-11-30 官方 GitHub 发布快照。",releaseSnapshot.checkedAt+" 官方 GitHub 发布快照。");
runtime = replace(runtime,"Preview uses verified release links from 30 Nov 2026. It is not a live release service; supported systems and file availability follow each repository.","Release snapshot checked "+releaseSnapshot.checkedAt+". If synchronization is unavailable, last-known records may be retained. Check GitHub for current availability.");
runtime = replace(runtime,"预览使用 2026-11-30 核对的发布链接，并非实时发布服务；支持的系统及文件以各仓库为准。",releaseSnapshot.checkedAt+" 发布数据快照；同步失败时可能保留上次记录，实际版本及安装包以 GitHub 为准。");
runtime = replace(runtime,"Snapshot · 2026-11-30","Snapshot · "+releaseSnapshot.checkedAt);
runtime = replace(runtime,"'快照 · 2026-11-30'","'快照 · "+releaseSnapshot.checkedAt+"'");
runtime = replace(runtime,"files.map(([file,bytes,os,arch])","files.map(([file,bytes,os,arch,url])");
runtime = replace(runtime,"source+'/download/'+r.tag+'/'+encodeURIComponent(file)","url");
runtime = replace(runtime,"['All','Windows','macOS','Linux'].map","['All','Windows','macOS','Linux',...(r?.files.some(f=>f[2]==='Android')?['Android']:[])].map");
runtime = runtime.replaceAll("GH+p.id+'/releases/tag/'+r.tag","r.url").replaceAll('${r.tag}','${esc(r.tag)}').replaceAll('${r.date}','${esc(r.date)}');

runtime = replace(runtime,"const asset=n=>window.EX_ASSETS?.[n]||('assets/'+n);","const asset=n=>'/ui/assets/'+n;\n"+routeHelpers);
runtime = replace(runtime,"let lang=store.get('ex-lang')||'en'","let lang=document.documentElement.lang||'en'");
runtime = replace(runtime,"document.title='EX Zone — '+(route==='home'?'Software ecosystem':route);",'');
runtime = replace(runtime,".innerHTML=header()+`<main id=\"main\" tabindex=\"-1\">${(views[route]||home)()}</main>`+footer()",".innerHTML=rewriteLinks(header()+`<main id=\"main\" tabindex=\"-1\">${(views[route]||home)()}</main>`+footer())");
runtime = replace(runtime,"let [r,p]=(location.hash.slice(1)||'home').split('/');","let r=document.documentElement.dataset.route||'home',p=document.documentElement.dataset.product||'db-ex';");
runtime = replace(runtime,"lang=v;store.set('ex-lang',lang)","if(!['en','zh-CN','zh-TW'].includes(v))return;store.set('ex-lang',v);window.location.assign(routePath(route,['product','versions','docs','downloads'].includes(route)?id:undefined,v));return");
runtime = replace(runtime,".innerHTML=catalogContent()",".innerHTML=rewriteLinks(catalogContent())");
runtime = replace(runtime,"window.addEventListener('hashchange',navigate);",'');
const guides=JSON.parse(await read('data/product-guides.json'));
assert.deepEqual(Object.keys(guides).sort(), [...ids].sort());
for(const id of ids){
  const guide=guides[id];
  assert(!guide.ref||/^[0-9a-f]{40}$/.test(guide.ref),id+' invalid guide ref');
  for(const row of guide.links)assert(/^(?:README\.md(?:#[^<>"\s]+)?|docs\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_.-]+\.md)$/.test(row[2]),row[2]);
}
runtime = replace(runtime,"function docs(){let p=find(id);","const productGuides="+JSON.stringify(guides)+";\nfunction docs(){let p=find(id);");
runtime = replace(runtime,"<h3 id=\"start\">${t('Getting started','快速开始')}</h3>","<div data-pagefind-ignore class=\"toolbar\"><input type=\"search\" class=\"search\" data-doc-search aria-label=\"${t('Search EX Zone','搜索 EX Zone')}\" placeholder=\"${t('Search EX Zone…','搜索 EX Zone…')}\"><div id=\"doc-search-status\" role=\"status\" aria-live=\"polite\"></div></div><div id=\"doc-search-results\" data-pagefind-ignore></div><h3 id=\"start\">${t('Getting started','快速开始')}</h3>");
runtime = replace(runtime,"<p class=\"previewnote\">${t('Page design preview: detailed, verified product documentation and full-text search will be connected during implementation.','页面设计预览：详细产品文档与全文搜索将在开发阶段接入。')}</p>","<h3 id=\"guide\">${t('Product-specific guidance','产品专项指南')}</h3><p>${esc(t(productGuides[p.id].en,productGuides[p.id].zh))}</p><div class=\"docblocks\">${productGuides[p.id].links.map(([en,zh,path])=>{const [file,hash]=path.split('#');const href=GH+p.id+'/blob/'+(productGuides[p.id].ref||'master')+'/'+file+(hash?'#'+encodeURIComponent(hash):'');return '<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"'+esc(href)+'\">'+esc(t(en,zh))+'<span>'+esc(t('Official repository documentation','官方仓库文档'))+'</span></a>'}).join('')}</div><p class=\"previewnote\">${t('Source: official repository README and linked documentation, checked 30 Nov 2026. Consult the repository for current limitations.','资料来源：官方仓库 README 及其文档链接，核对日期 2026-11-30；当前限制以仓库为准。')}</p>");
runtime = replace(runtime,"['licenses',t('Licenses','许可证')]].map","['licenses',t('Licenses','许可证')],['guide',t('Product guide','产品指南')]].map");
runtime = replace(runtime,"<main id=\"main\" tabindex=\"-1\">","<main id=\"main\" tabindex=\"-1\" data-pagefind-body data-pagefind-filter=\"section:${route}\">");

// Repository rename: change links in generated output, never the locked input.
runtime = runtime.replaceAll("ex-series-logos", "ex-brand");
runtime = replace(runtime,"Verified release snapshot · 30 Nov 2026","Verified release snapshot · "+releaseSnapshot.checkedAt);
runtime = replace(runtime,"已核对发布快照 · 2026-11-30","已核对发布快照 · "+releaseSnapshot.checkedAt);
// Stable-first downloads; explicitly labelled prerelease when no stable version exists.
const previewLatest=Object.fromEntries(ids.flatMap(id=>{const r=releaseSnapshot.products[id].releases.find(x=>x.pre);return r?[[id,r]]:[]}));
runtime = replace(runtime,"function download(){let p=find(id),r=latest[p.id];","const previewLatest="+JSON.stringify(previewLatest)+";\nfunction download(){let p=find(id),r=latest[p.id]||previewLatest[p.id];");
runtime = replace(runtime,"${r?`<span class=\"chip\">${esc(r.tag)}</span>`:`<span class=\"chip neutral\">${t('Check GitHub','查看 GitHub')}</span>`}","${r?`<span class=\"chip ${r.pre?'neutral':''}\">${esc(r.tag)}${r.pre?' · '+t('Preview','预览版'):''}</span>`:`<span class=\"chip neutral\">${t('Check GitHub','查看 GitHub')}</span>`}");
runtime = replace(runtime,"No stable release was verified for this product in the snapshot.","No published release was verified for this product in the snapshot.");
runtime = replace(runtime,"当前快照未核对到该产品的稳定版本。","当前快照未核对到该产品的发布版本。");
runtime = replace(runtime,"No verified installer for this platform in the preview.","No verified installer for this platform in the selected release.");
runtime = replace(runtime,"当前预览没有该平台已核对的安装包。","当前版本没有该平台已核对的安装包。");
runtime = replace(runtime,"platform='All';showPre=false;category='all';query='';render();","platform='All';showPre=route==='versions'&&!latest[id];category='all';query='';render();");

// M5 factual content and policy routes.
const oldMockStart=runtime.indexOf('function mockup(p){');
const oldMockEnd=runtime.indexOf('function detail(){',oldMockStart);
assert(oldMockStart>=0&&oldMockEnd>oldMockStart);
runtime=runtime.slice(0,oldMockStart)+'const productEvidence='+JSON.stringify(evidence)+';\n'+await read('scripts/runtime-evidence.js')+'\n'+runtime.slice(oldMockEnd);
runtime=replace(runtime,"<p>${t(p.long,p.longzh)}</p>","<p>${t(p.long,p.longzh)}</p>${licenseInfo(p)}");
runtime=replace(runtime,"<p>${t('See the individual repository for the applicable license terms.','适用许可证以各项目仓库为准。')}</p>","${licenseInfo(p)}");
runtime=replace(runtime,"The product artwork is from the locked brand asset kit. Actual screenshots, detailed feature lists and verified compatibility are to be added before launch.","The product icon uses the locked EX Brand. Interface captures, when present, are historical evidence and may not reflect the latest release. Check the official release and documentation for current compatibility.");
runtime=replace(runtime,"产品图标来自锁定品牌素材包。正式上线前补齐真实截图、详细功能清单及已验证的兼容信息。","产品图标采用锁定的 EX 品牌资源。已展示的界面截图为历史验收记录，不一定代表最新版本；当前兼容性请查看官方发布与文档。");
runtime=replace(runtime,"<a href=\"#preferences\">${t('Appearance & language','外观与语言')}</a><a href=\"${GH}ex-zone\"","<a href=\"#preferences\">${t('Appearance & language','外观与语言')}</a><a href=\"#privacy\">${t('Privacy','隐私信息')}</a><a href=\"#licenses\">${t('Licenses','许可证')}</a><a href=\"#terms\">${t('Usage notice','使用说明')}</a><a href=\"${GH}ex-zone\"");
runtime=replace(runtime,"const views={home,products:catalog,product:detail,downloads:download,versions,docs,changelog,developers,about,preferences};","const views={home,products:catalog,product:detail,downloads:download,versions,docs,changelog,developers,about,preferences,privacy,licenses,terms};");
// Keep locked HTML and stable route keys; use verified current GitHub slugs for live links.
runtime = runtime.replaceAll('GH+p.id','GH+repositorySlug(p.id)').replaceAll('xzcode/\${p.id}','xzcode/\${repositorySlug(p.id)}');
runtime = 'const repositoryMoves='+JSON.stringify(REPOSITORY_MOVES)+';\nconst repositorySlug=id=>repositoryMoves[id]||id;\n'+runtime;
// N2: use the confirmed current library repository.
runtime=runtime.replaceAll("GH+'network-core-ex'","GH+repositorySlug('network-core-ex')");
// UI V2 uses reviewed web exports; stable product keys remain unchanged.
runtime=replace(runtime,"const asset=n=>'/ui/assets/'+n;","const asset=n=>{const k=n.replace(/\\.png$/,'');if(k==='ex-dark'||k==='ex-light')return '/brand/v2.2/ex-master-tile.webp';if(k==='ex-zone')return '/brand/v2.2/ex-zone-social.png';if(k==='favicon-32')return '/brand/v2.2/icon-32.png';const mapped=repositorySlug(k);if(mapped==='ex-diff')return '/brand/v2.4/ex-diff.webp';if(mapped==='ex-remote')return '/brand/v2.6/ex-remote.webp';if(mapped==='ex-commander')return '/brand/v2.7/ex-commander.webp';return brandProductIds.includes(mapped)?'/brand/v2.1/'+mapped+'.webp':'/ui/assets/'+n;};");
runtime='const brandProductIds='+JSON.stringify(Object.keys(brandV2.files).filter(n=>n.endsWith('.webp')&&n!=='ex-master.webp').map(n=>n.slice(0,-5)))+';\n'+runtime;
runtime=runtime.replaceAll('DESIGN PREVIEW · BRAND V1.0','EX SERIES · BRAND V2.1').replaceAll('设计预览 · 品牌 V1.0','EX 系列 · 品牌 V2.1').replaceAll('EX Series V1.0 identity system','EX Series identity system').replaceAll('EX 系列 V1.0 品牌规范','EX 系列品牌规范');
runtime=replace(runtime,'const views={home,products:catalog,','const views={home:homeV2,products:catalog,');
runtime=replace(runtime,'const views={home:homeV2,',await read('scripts/runtime-v2.js')+'\nconst views={home:homeV2,');
runtime=replace(runtime,'product:detail,downloads:download,','product:detailV2,downloads:download,');
runtime=replace(runtime,'let links=navs().map(',"let links=[['home',t('Home','首页')],...navs(),['about',t('About','关于')]].map(");
runtime=replace(runtime,
  '<div class="tools"><a class="iconlink" href="${GH}" title="GitHub" target="_blank" rel="noopener noreferrer">${icon(\'github\')}</a>',
  '<div class="tools">${v2HeaderSearch()}');
runtime=runtime.replace("theme=store.get('ex-theme')||'system'","theme=store.get('ex-theme')||'light'");
runtime=runtime.replace("EX SERIES / V1.0","EX SERIES / V2.2");
runtime=runtime.replaceAll("BRAND V2.1","BRAND V2.2").replaceAll("品牌 V2.1","品牌 V2.2");
runtime=replace(runtime,'<span>EX Zone</span></a>','<span>EX Zone<small>EX Series Software</small></span></a>');
runtime=replace(runtime,"a.map(productCard).join('')","a.map(brightCatalogCard).join('')");
runtime=replace(runtime,"['changelog',t('Changelog','更新日志')]","['blog',t('Blog','博客')]");
runtime=replace(runtime,'downloads:download,versions,docs,changelog,','downloads:downloadOverviewV22,versions,docs:docsOverviewV22,changelog,blog:brightBlog,search:brightSearch,');
runtime=replace(runtime,"routePath(route,['product','versions','docs','downloads'].includes(route)?id:undefined,v)","routePath(route,['product','versions','docs','downloads'].includes(route)&&document.documentElement.dataset.overview!=='true'?id:undefined,v)");
runtime=replace(runtime,"aria-label=\"Mobile navigation\">${links}","aria-label=\"Mobile navigation\">${links}<a href=\"#search\">${t('Search EX Series','搜索 EX 系列')}</a>");
runtime=replace(runtime,"select('language',lang,[['en','EN'],['zh-CN','简体中文'],['zh-TW','繁體中文']])","headerSelect('language',siteLanguageMode(),siteLanguageOptions())");
runtime=replace(runtime,"select('theme',theme,[","headerSelect('theme',theme,[");
runtime=replace(runtime,"if(!['en','zh-CN','zh-TW'].includes(v))return;store.set('ex-lang',v);window.location.assign(routePath(route,['product','versions','docs','downloads'].includes(route)&&document.documentElement.dataset.overview!=='true'?id:undefined,v));return","changeSiteLanguage(v);return");
runtime=replace(runtime,"English is the default. Your preference is stored on this device.","Follow your browser language automatically, or choose a language to keep on this device.");
runtime=replace(runtime,"默认英文，语言偏好保存在本设备。","自动跟随浏览器语言，也可以手动选择语言并保存到本设备。");
runtime=replace(runtime,"[['en','English'],['zh-CN','简体中文'],['zh-TW','繁體中文']].map(([v,l])=>`<button class=\"filter ${v===lang?'active':''}\" data-action=\"set-lang\"","[['auto',t('Follow browser','跟随浏览器')],['en','English'],['zh-CN','简体中文'],['zh-TW','繁體中文']].map(([v,l])=>`<button class=\"filter ${v===siteLanguageMode()?'active':''}\" data-action=\"set-lang\"");
await save('public/ui/runtime.js', runtime);
const common = ['home','products','downloads','docs','changelog','blog','search','developers','about','preferences','privacy','licenses','terms'].map(route=>({route,product:'db-ex',suffix:route==='home'?'':route}));
const details = ids.flatMap(product=>[{route:'product',product,suffix:'products/'+product},{route:'versions',product,suffix:'products/'+product+'/versions'},{route:'downloads',product,suffix:'downloads/'+product},{route:'docs',product,suffix:'docs/'+product}]);
const all = [];
for (const lang of ['en','zh-CN','zh-TW']) for(const page of [...common,...details]) {
  const path = [lang==='en'?'':lang.toLowerCase(),page.suffix].filter(Boolean).join('/');
  const html = { lang, dataset:{route:page.route,product:page.product,overview:String(page.suffix===page.route)} }, appNode = {innerHTML:''};
  const win = {scrollTo(){},addEventListener(){}};
  const ctx = vm.createContext({window:win,document:{documentElement:html,getElementById:()=>appNode,addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:true,addEventListener(){}})});
  vm.runInContext(trad,ctx,{timeout:1000}); vm.runInContext(runtime,ctx,{timeout:1000});
  assert(appNode.innerHTML.includes('<main id="main"'), path);
  assert(!/href="#(?:home|products|product|downloads|versions|docs|changelog|blog|search|developers|about|preferences|privacy|licenses|terms)(?:\/|\")/.test(appNode.innerHTML),path);
  all.push({path,lang,route:page.route,product:page.product,overview:page.suffix===page.route,markup:appNode.innerHTML});
}
const paths = new Set(all.map(p=>'/'+(p.path?p.path+'/':'')));
assert.equal(paths.size,all.length);
for(const p of all) for(const m of p.markup.matchAll(/href="(\/[^"#]*)"/g)) assert(paths.has(m[1]), `Broken internal link: ${p.path} -> ${m[1]}`);
await save('src/generated/pages.json',JSON.stringify(all));
console.log(`Verified approved UI SHA-256; extracted ${expected.length} original PNGs plus ${extra.length} verified additional product icons; rendered ${all.length} localized static route bodies; all internal links resolve.`);
