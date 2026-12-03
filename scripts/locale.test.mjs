import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {test} from 'node:test';

const source=readFileSync(new URL('../public/ui-search/locale-init.js',import.meta.url),'utf8');
function boot({languages=['en-US'],lang='en',href='https://example.test/',stored=null,session=null,route='home',storageBlocked=false}={}){
  let local=stored,sessionValue=session;
  const replaced=[],events={};
  const location={href,replace:url=>replaced.push(url),reload:()=>replaced.push('reload')};
  const storage=(read,write)=>({getItem:()=>{if(storageBlocked)throw Error('storage blocked');return read()},setItem:(_,v)=>{if(storageBlocked)throw Error('storage blocked');write(v)}});
  const window={location,localStorage:storage(()=>local,v=>local=v),sessionStorage:storage(()=>sessionValue,v=>sessionValue=v),addEventListener:(name,cb)=>{events[name]=cb}};
  const navigator={languages,language:languages[0]};
  const document={documentElement:{lang,dataset:route?{route}:{}}};
  vm.runInNewContext(source,{window,navigator,document,URL});
  return {api:window.EXLocale,replaced,events,navigator,document,getSaved:()=>local};
}
test('browser language resolution follows ordered supported preferences and script/region',()=>{
  const {api}=boot();
  for(const [input,want] of [
    [['zh-CN'],'zh-CN'],[['zh-SG'],'zh-CN'],[['zh-Hans-HK'],'zh-CN'],
    [['zh-TW'],'zh-TW'],[['zh-HK'],'zh-TW'],[['zh-MO'],'zh-TW'],[['zh-Hant-CN'],'zh-TW'],
    [['en-MY','zh-CN'],'en'],[['fr-FR','zh-HK'],'zh-TW'],[['fr-FR','de-DE'],'en'],
    [['zh'],'zh-CN'],[[],'en']
  ])assert.equal(api.browserLocale(input),want,JSON.stringify(input));
});
test('auto selects localized pages while retaining query and fragment',()=>{
  const r=boot({languages:['zh-CN'],href:'https://example.test/search/?q=database#results',route:'search'});
  assert.equal(r.api.preference(),'auto');
  assert.deepEqual(r.replaced,['https://example.test/zh-cn/search/?q=database#results']);
  assert.equal(r.getSaved(),null);
});
test('old saved manual choices take priority over browser locale',()=>{
  const r=boot({languages:['zh-CN'],lang:'zh-CN',href:'https://example.test/zh-cn/products/db-ex/',stored:'en',route:'product'});
  assert.equal(r.api.preference(),'en');
  assert.deepEqual(r.replaced,['https://example.test/products/db-ex/']);
});
test('correct localized routes do not redirect; a browser language change applies in auto mode',()=>{
  const r=boot({languages:['zh-Hant'],lang:'zh-TW',href:'https://example.test/zh-tw/downloads/shell-ex/',route:'downloads'});
  assert.deepEqual(r.replaced,[]);
  r.navigator.languages=['en-GB'];
  r.events.languagechange();
  assert.deepEqual(r.replaced,['https://example.test/downloads/shell-ex/']);
});
test('manual mode ignores browser changes; returning to auto uses current browser preference',()=>{
  const r=boot({languages:['zh-CN'],lang:'en',href:'https://example.test/docs/ex-vision/#guide',stored:'en',route:'docs'});
  r.events.languagechange();
  assert.deepEqual(r.replaced,[]);
  assert.equal(r.api.setPreference('auto'),true);
  assert.equal(r.getSaved(),'auto');
  assert.deepEqual(r.replaced,['https://example.test/zh-cn/docs/ex-vision/#guide']);
});
test('same-language preference change refreshes the UI without changing the URL',()=>{
  const r=boot();
  assert.equal(r.api.setPreference('en'),true);
  assert.deepEqual(r.replaced,['reload']);
});
test('unknown routes such as 404 do not redirect; storage errors do not break detection',()=>{
  assert.deepEqual(boot({route:null,languages:['zh-CN']}).replaced,[]);
  assert.deepEqual(boot({storageBlocked:true,languages:['zh-CN']}).replaced,['https://example.test/zh-cn/']);
});
