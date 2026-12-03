// Pagefind indexes the already-built static pages. Render text safely without injecting result HTML.
(() => {
  let timer, generation=0, loader;
  const locale=()=>document.documentElement.lang;
  const message=(en,zh,tw)=>locale()==='en'?en:locale()==='zh-TW'?tw:zh;
  const localPath=(url)=>{
    try{const u=new URL(url,location.origin);return u.origin===location.origin&&u.pathname.startsWith('/')?u.pathname+u.search+u.hash:null;}catch{return null;}
  };
  function clear(input){
    const status=document.getElementById('doc-search-status'),target=document.getElementById('doc-search-results');
    if(status)status.textContent='';if(target)target.replaceChildren();
    return {status,target};
  }
  document.addEventListener('input',e=>{
    const input=e.target;
    if(!(input instanceof HTMLInputElement)||!input.matches('[data-doc-search]'))return;
    clearTimeout(timer);const seq=++generation,q=input.value.trim().slice(0,200);
    const {status,target}=clear(input);if(!status||!target||!q)return;
    status.textContent=message('Searching…','正在搜索…','正在搜尋…');
    timer=setTimeout(async()=>{
      try{
        loader ||= import('/pagefind/pagefind.js');
        const api=await loader;
        const search=await api.search(q);
        const data=await Promise.all(search.results.slice(0,15).map(r=>r.data()));
        if(seq!==generation||!target.isConnected)return;
        const seen=new Set();
        for(const row of data){
          const url=localPath(row.url);
          if(!url||seen.has(url))continue;seen.add(url);
          const item=document.createElement('div');item.className='filerow';
          const info=document.createElement('div');info.className='filetitle';
          const link=document.createElement('a');link.className='textlink';link.href=url;link.textContent=row.meta?.title||url;
          const desc=document.createElement('small');desc.textContent=row.plain_excerpt||'';
          info.append(link,desc);item.append(info);target.append(item);
        }
        status.textContent=seen.size?message('Matching pages: ','匹配页面：','相符頁面：')+seen.size:message('No matching pages.','未找到相关页面。','未找到相關頁面。');
      }catch{
        if(seq!==generation||!target.isConnected)return;
        loader=undefined;status.textContent=message('Search is unavailable. You can still browse the guides.','搜索暂不可用，仍可浏览指南。','搜尋暫不可用，仍可瀏覽指南。');
      }
    },200);
  });
  // A genuine site-wide search submitted from the global header.
  const initialQuery=new URLSearchParams(location.search).get('q');
  const input=document.querySelector('[data-doc-search]');
  if(initialQuery&&input){
    input.value=initialQuery.trim().slice(0,200);
    input.dispatchEvent(new Event('input',{bubbles:true}));
  }
})();
