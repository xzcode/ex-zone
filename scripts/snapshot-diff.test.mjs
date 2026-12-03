import {test} from 'node:test';
import assert from 'node:assert/strict';
import {snapshotChanged} from './snapshot-diff.mjs';
const file=['App-x64.exe',1024,'Windows','x64','https://github.com/xzcode/ex-shell/releases/download/v1/App-x64.exe'];
const file2=['App-arm64.dmg',4096,'macOS','Apple Silicon','https://github.com/xzcode/ex-shell/releases/download/v1/App-arm64.dmg'];
const release={id:'shell-ex',tag:'v1',date:'2026-12-01',publishedAt:'2026-12-01T00:00:00Z',pre:false,url:'https://github.com/xzcode/ex-shell/releases/tag/v1',files:[file,file2]};
const previous={schema:1,checkedAt:'2026-12-01',products:{'shell-ex':{status:'checked',checkedAt:'2026-12-01',stableTag:'v1',releases:[release]}}};
const clone=()=>structuredClone(previous);
const changed=(edit)=>{const next=clone();edit(next,next.products['shell-ex'],next.products['shell-ex'].releases[0]);assert.equal(snapshotChanged(previous,next),true)};
test('unchanged content with a new check date does not trigger publication',()=>{
 const next=clone();next.checkedAt='2026-12-03';next.products['shell-ex'].checkedAt=next.checkedAt;
 assert.equal(snapshotChanged(previous,next),false);
});
test('API response order and property order do not cause builds',()=>{
 const next=clone();next.products['shell-ex'].releases[0].files.reverse();
 next.products['shell-ex'].releases[0]=Object.fromEntries(Object.entries(next.products['shell-ex'].releases[0]).reverse());
 assert.equal(snapshotChanged(previous,next),false);
});
test('new releases, actual asset changes, stable/preview changes are deployable changes',()=>{
 changed((_,p,r)=>{p.releases.push({...r,tag:'v2',publishedAt:'2026-12-02T00:00:00Z'});p.stableTag='v2'});
 changed((_,p,r)=>r.files.push(['new.apk',100,'Android','arm64','https://github.com/xzcode/ex-shell/releases/download/v1/new.apk']));
 changed((_,p,r)=>r.files[0][1]=1025);
 changed((_,p,r)=>r.files[0][4]+='?v=2');
 changed((_,p,r)=>r.pre=true);
 changed((_,p,r)=>p.stableTag=null);
 changed((_,p,r)=>r.publishedAt='2026-12-02T00:00:00Z');
});
test('removed installers, releases and changed availability are not ignored',()=>{
 changed((_,p,r)=>r.files.pop());
 changed((_,p)=>p.releases=[]);
 changed((_,p)=>p.status='stale');
 changed(s=>delete s.products['shell-ex']);
});
test('new product and initial snapshot require publication',()=>{
 assert(snapshotChanged({},previous));
 changed(s=>s.products['ex-vision']={status:'checked',checkedAt:'2026-12-03',stableTag:null,releases:[]});
});
