import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,PRODUCTS,mergeProduct,repositorySlug,repositoryReleaseApi,REPOSITORY_IDS,TARGET_REPOSITORY_SLUGS} from './release-data.mjs';
const p='shell-ex',url='https://github.com/xzcode/ex-shell/releases/';
const r={tag_name:'v1',published_at:'2026-11-30T00:00:00Z',html_url:url+'tag/v1',prerelease:false,assets:[{name:'Shell_arm64.dmg',size:1024,browser_download_url:url+'download/v1/Shell_arm64.dmg'},{name:'Shell_x64.exe',size:2000,browser_download_url:url+'download/v1/Shell_x64.exe'},{name:'source.tar.gz',size:20,browser_download_url:url+'download/v1/source.tar.gz'},{name:'malicious.exe',size:20,browser_download_url:'https://evil.example/file'}]};
test('official assets, architecture and source exclusion',()=>{const x=normalize(p,r);assert.equal(x.files.length,2);assert.deepEqual(x.files[0].slice(2,4),['macOS','Apple Silicon']);assert.equal(x.files[1][4],r.assets[1].browser_download_url)});
test('drafts and untrusted sources are rejected',()=>{assert.equal(normalize(p,{...r,draft:true}),null);assert.equal(normalize(p,{...r,html_url:'https://example.com'}),null)});
test('missing publish date and unsupported package formats',()=>{assert.equal(normalize(p,{...r,published_at:null}),null);assert.equal(normalize(p,{...r,assets:[r.assets[2]]}).files.length,0)});
test('preserve prerelease flag',()=>{assert.equal(normalize(p,{...r,prerelease:true}).pre,true);assert.equal(PRODUCTS.length,14)});
test('failed sync retains known releases',()=>{const a=normalize(p,r);const b=mergeProduct(p,[],null,{checkedAt:'2026-11-29',releases:[a]},{listOk:false,latestOk:false,checkedAt:'2026-11-30'});assert.equal(b.status,'stale');assert.equal(b.checkedAt,'2026-11-29');assert.equal(b.stableTag,'v1');assert.deepEqual(b.releases,[a])});
test('preview-only product has no stable version',()=>{const a=normalize(p,{...r,prerelease:true});const b=mergeProduct(p,[a],null,null,{listOk:true,latestOk:true,checkedAt:'2026-11-30'});assert.equal(b.status,'checked');assert.equal(b.stableTag,null);assert.equal(b.releases.length,1)});

test('renamed repositories retain stable product IDs and validate current URLs',()=>{
 assert.equal(repositorySlug('execvori-ex'),'ex-pilot');
 const canonical='https://github.com/xzcode/ex-pilot/releases/';
 const release={...r,html_url:canonical+'tag/v1',assets:[{name:'pilot-x64.exe',size:2000,browser_download_url:canonical+'download/v1/pilot-x64.exe'}]};
 const result=normalize('execvori-ex',release);
 assert.equal(result.id,'execvori-ex');assert.equal(result.files.length,1);
 assert.equal(normalize('execvori-ex',{...release,html_url:'https://github.com/xzcode/unrelated/releases/tag/v1'}),null);
});

test('N2 current repository links match all thirteen verified moves',()=>{
 const moves={"shell-ex":"ex-shell","db-ex":"ex-db","toolbox-ex":"ex-toolbox","diff-ex":"ex-diff","cdc-ex":"ex-cdc","office-ex":"ex-office","mail-ex":"ex-mail","remote-ex":"ex-remote","network-ex":"ex-network","battle-ex":"ex-battle","design-ex":"ex-design","execvori-ex":"ex-pilot","network-core-ex":"ex-network-core"};
 for(const id of PRODUCTS)assert.equal(repositorySlug(id),moves[id]||id);
 assert.equal(repositorySlug('network-core-ex'),'ex-network-core');
 for(const id of ['office-ex','design-ex']){
  const prefix='https://github.com/xzcode/'+moves[id]+'/releases/';
  const release={...r,html_url:prefix+'tag/v1',assets:[{name:'app-x64.exe',size:2000,browser_download_url:prefix+'download/v1/app-x64.exe'}]};
  const result=normalize(id,release);
  assert.equal(result.id,id);assert.equal(result.files.length,1);
 }
});

test('immutable repository IDs and approved rename aliases survive concurrent moves',()=>{
 assert.equal(new Set(Object.values(REPOSITORY_IDS)).size,PRODUCTS.length);
 for(const id of PRODUCTS){
  assert.match(REPOSITORY_IDS[id],/^\d+$/);
  assert.equal(repositoryReleaseApi(id,'?per_page=30'),'https://api.github.com/repositories/'+REPOSITORY_IDS[id]+'/releases?per_page=30');
  assert.equal(repositoryReleaseApi(id,'/latest'),'https://api.github.com/repositories/'+REPOSITORY_IDS[id]+'/releases/latest');
  for(const slug of [id,TARGET_REPOSITORY_SLUGS[id]]){
   const prefix='https://github.com/xzcode/'+slug+'/releases/';
   const release={...r,html_url:prefix+'tag/v1',assets:[{name:'app-x64.exe',size:1024,browser_download_url:prefix+'download/v1/app-x64.exe'},{name:'bad.exe',size:1024,browser_download_url:'https://github.com/other/'+slug+'/releases/download/v1/bad.exe'}]};
   const result=normalize(id,release);
   assert.equal(result.id,id);assert.equal(result.files.length,1);
   assert.equal(normalize(id,{...release,html_url:'https://github.com/xzcode/unregistered/releases/tag/v1'}),null);
  }
 }
 assert.throws(()=>repositoryReleaseApi('unknown','/latest'));
 assert.throws(()=>repositoryReleaseApi('shell-ex','/unexpected'));
});

test('Commander canonical identity and release without installers',()=>{assert(PRODUCTS.includes('ex-commander'));assert.equal(repositorySlug('ex-commander'),'ex-commander');assert.equal(REPOSITORY_IDS['ex-commander'],'1492099465');const result=normalize('ex-commander',{...r,html_url:'https://github.com/xzcode/ex-commander/releases/tag/v0.1.0',tag_name:'v0.1.0',assets:[]});assert.equal(result.tag,'v0.1.0');assert.deepEqual(result.files,[])});
