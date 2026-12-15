export const PRODUCTS=['shell-ex','db-ex','toolbox-ex','diff-ex','cdc-ex','office-ex','mail-ex','remote-ex','network-ex','battle-ex','design-ex','execvori-ex','ex-vision','ex-commander'];
// Verified in-place repository moves. Product IDs and website paths stay stable.
export const REPOSITORY_MOVES=Object.freeze({"shell-ex":"ex-shell","db-ex":"ex-db","toolbox-ex":"ex-toolbox","diff-ex":"ex-diff","cdc-ex":"ex-cdc","office-ex":"ex-office","mail-ex":"ex-mail","remote-ex":"ex-remote","network-ex":"ex-network","battle-ex":"ex-battle","design-ex":"ex-design","execvori-ex":"ex-pilot","network-core-ex":"ex-network-core","ex-vision":"ex-vision","ex-commander":"ex-commander"});
export const PRODUCT_NAMES=Object.freeze({"shell-ex":"EX Shell","db-ex":"EX DB","toolbox-ex":"EX Toolbox","diff-ex":"EX Diff","cdc-ex":"EX CDC","office-ex":"EX Office","mail-ex":"EX Mail","remote-ex":"EX Remote","network-ex":"EX Network","battle-ex":"EX Battle","design-ex":"EX Design","execvori-ex":"EX Pilot","network-core-ex":"EX Network Core","ex-vision":"EX Vision","ex-commander":"EX Commander"});
export const REPOSITORY_IDS=Object.freeze({"shell-ex":"1468624378","db-ex":"1468638278","toolbox-ex":"1465103557","diff-ex":"1474312085","cdc-ex":"1472868372","office-ex":"1469921872","mail-ex":"1474110282","remote-ex":"1471387276","network-ex":"1471614643","battle-ex":"1474142358","design-ex":"1477306962","execvori-ex":"1477618665","ex-vision":"1480831982","ex-commander":"1492099465"});
export const TARGET_REPOSITORY_SLUGS=Object.freeze({"shell-ex":"ex-shell","db-ex":"ex-db","toolbox-ex":"ex-toolbox","diff-ex":"ex-diff","cdc-ex":"ex-cdc","office-ex":"ex-office","mail-ex":"ex-mail","remote-ex":"ex-remote","network-ex":"ex-network","battle-ex":"ex-battle","design-ex":"ex-design","execvori-ex":"ex-pilot","ex-vision":"ex-vision","ex-commander":"ex-commander"});
export const repositorySlug=id=>REPOSITORY_MOVES[id]||id;
export function repositoryReleaseApi(id,suffix){
 const stableId=REPOSITORY_IDS[id];
 if(!stableId||!["?per_page=30","/latest"].includes(suffix))throw Error("Unknown repository or release query");
 return "https://api.github.com/repositories/"+stableId+"/releases"+suffix;
}
export function normalize(id,r){
  if(!r||r.draft||typeof r.tag_name!=='string'||!r.tag_name||r.tag_name.length>160||!r.published_at||!Number.isFinite(Date.parse(r.published_at)))return null;
  if(!REPOSITORY_IDS[id])return null;
  const approved=[id,TARGET_REPOSITORY_SLUGS[id]].map(slug=>'https://github.com/xzcode/'+slug+'/releases/');
  const valid=(url,kind)=>typeof url==='string'&&approved.some(prefix=>url.startsWith(prefix+kind+'/'))&&!/[\x00-\x20"'<>\\]/.test(url);
  if(!valid(r.html_url,'tag'))return null;
  const files=[];
  for(const a of r.assets||[]){
    if(typeof a.name!=='string'||a.name.length>250||!Number.isSafeInteger(a.size)||a.size<=0||!valid(a.browser_download_url,'download'))continue;
    const n=a.name.toLowerCase();let os;
    if(/\.(exe|msi|msix)$/.test(n))os='Windows';
    else if(/\.dmg$/.test(n))os='macOS';
    else if(/\.(deb|rpm|appimage)$/.test(n))os='Linux';
    else if(/\.apk$/.test(n))os='Android';
    else if(/\.zip$/.test(n)&&/(?:^|[-_.])(mac|macos|darwin)(?:[-_.]|$)/.test(n))os='macOS';
    else if(/\.zip$/.test(n)&&/(?:^|[-_.])(win|windows)(?:[-_.]|$)/.test(n))os='Windows';
    else continue;
    const arch=/(?:^|[-_.])(aarch64|arm64)(?:[-_.]|$)/.test(n)?(os==='macOS'?'Apple Silicon':'arm64'):/universal/.test(n)?'Universal':/(?:^|[-_.])(amd64|x86_64|x64)(?:[-_.]|$)/.test(n)?(os==='macOS'?'Intel x64':'x64'):/(?:^|[-_.])(i386|i686|x86)(?:[-_.]|$)/.test(n)?'x86':'Unspecified';
    files.push([a.name,a.size,os,arch,a.browser_download_url]);
  }
  return {id,tag:r.tag_name,date:r.published_at.slice(0,10),publishedAt:r.published_at,pre:!!r.prerelease,url:r.html_url,files};
}
export function mergeProduct(id,list,latest,previous,{listOk,latestOk,checkedAt}){
  let rows=[...list]; if(latest&&!rows.some(r=>r.tag===latest.tag))rows.push(latest);
  let stale=!listOk||!latestOk;
  if(stale||(!rows.length&&previous?.releases?.length)){
    if(!rows.length&&previous?.releases?.length)stale=true;
    for(const r of previous?.releases||[])if(!rows.some(x=>x.tag===r.tag))rows.push(r);
  }
  rows.sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
  return {status:stale?(rows.length?'stale':'unavailable'):'checked',checkedAt:stale?(previous?.checkedAt||checkedAt):checkedAt,stableTag:latest&&!latest.pre?latest.tag:rows.find(r=>!r.pre)?.tag||null,releases:rows};
}
