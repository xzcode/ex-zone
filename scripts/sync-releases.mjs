import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { PRODUCTS, normalize, mergeProduct, repositoryReleaseApi } from './release-data.mjs';
import { snapshotChanged } from './snapshot-diff.mjs';
const file=resolve('data/releases.json');
let old={products:{}};
try {old=JSON.parse(await readFile(file,'utf8'))} catch(e){if(e.code!=='ENOENT')throw e}
const checkedAt=new Date().toISOString().slice(0,10);
const next={schema:1,checkedAt,products:{}};
const token=process.env.GITHUB_TOKEN;
const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'EX-Zone-release-sync',...(token?{Authorization:'Bearer '+token}:{})};
async function get(id,suffix){
  const res=await fetch(repositoryReleaseApi(id,suffix),{headers,signal:AbortSignal.timeout(15000),redirect:'error'});
  if(res.status===404&&suffix==='/latest')return null;
  if(!res.ok)throw Error('GitHub HTTP '+res.status);
  return res.json();
}
for(const id of PRODUCTS){
  let list=[],latest=null,listOk=false,latestOk=false,failures=[];
  try {const data=await get(id,'?per_page=30');if(!Array.isArray(data))throw Error('Invalid release list');list=data.map(r=>normalize(id,r)).filter(Boolean);listOk=true;}catch(e){failures.push(String(e.message).slice(0,100))}
  try {const data=await get(id,'/latest');latest=data?normalize(id,data):null;latestOk=!data||!!latest;}catch(e){failures.push(String(e.message).slice(0,100))}
  next.products[id]=mergeProduct(id,list,latest,old.products?.[id],{listOk,latestOk,checkedAt});
  console.log(id,next.products[id].status,next.products[id].releases.length,failures.join('; '));
}
if(process.argv.includes('--require-complete')){
  const failed=PRODUCTS.filter(id=>next.products[id].status!=='checked');
  if(failed.length)throw Error('Incomplete refresh; existing snapshot preserved: '+failed.join(', '));
}
// A requested deployment build records its actual successful verification date.
// A standalone content-only check can still preserve unchanged files byte-for-byte.
const contentChanged=snapshotChanged(old,next);
const refreshDate=process.argv.includes('--refresh-check-date') &&
  (old.checkedAt!==next.checkedAt || PRODUCTS.some(id=>old.products?.[id]?.checkedAt!==next.products[id].checkedAt));
if(!contentChanged&&!refreshDate){
  console.log('All release data verified; snapshot is unchanged.');
} else {
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file+'.tmp',JSON.stringify(next,null,2)+'\n');
  await rename(file+'.tmp',file);
  console.log(contentChanged?'Release content changed; wrote verified snapshot.':'Release content unchanged; updated successful verification date.');
}
