// EX Zone V2.0 — reference-directed landing page. All product names and release
// state derive from the existing runtime; only source-verified captures are shown.
function v2Capture(id,cl=''){
 const p=find(id),shot=productEvidence[id]?.screenshot;
 if(!shot)return '';
 return '<a class="v2-window '+cl+'" href="#product/'+p.id+'" aria-label="'+esc(p.name)+'"><div class="v2-window-bar"><span class="v2-window-title">'+picture(p.id)+'<b>'+esc(p.name)+'</b></span><span class="v2-window-controls" aria-hidden="true"><i></i><i></i><i></i></span></div><img class="v2-capture" src="'+esc(shot.file)+'" alt="'+esc(t(shot.en,shot.zh))+'" width="'+shot.width+'" height="'+shot.height+'"></a>';
}
function v2Featured(id,kicker){
 const p=find(id),shot=productEvidence[id]?.screenshot;
 return '<article class="v2-featured-card" data-product-id="'+p.id+'"><div class="v2-feature-copy"><div class="v2-feature-brand">'+picture(p.id)+'<span>'+esc(kicker)+'</span></div><h3>'+esc(p.name)+'</h3><p>'+esc(t(p.en,p.zh))+'</p>'+textlink('#product/'+p.id,t('Explore product','了解产品'))+'</div>'+(shot?'<a class="v2-feature-image" href="#product/'+p.id+'"><img loading="lazy" src="'+esc(shot.file)+'" alt="'+esc(t(shot.en,shot.zh))+'" width="'+shot.width+'" height="'+shot.height+'"></a>':'<div class="v2-feature-empty">'+picture(p.id)+'<span>'+t('Interface preview pending','界面预览待补充')+'</span></div>')+'</article>';
}
function v2Product(p){
 return '<a class="v2-product" href="#product/'+p.id+'">'+picture(p.id)+'<span><strong>'+esc(p.name)+'</strong><small>'+esc(t(p.en,p.zh))+'</small></span>'+icon('arrow')+'</a>';
}
function v2Office(){
 const components=[['ex-word','EX Word',t('Documents','文档')],['ex-excel','EX Excel',t('Spreadsheets','表格')],['ex-powerpoint','EX PowerPoint',t('Presentations','演示')]];
 return '<section class="v2-office"><div class="v2-office-copy">'+picture('office-ex')+'<div><div class="v2-kicker">'+t('PRODUCTIVITY SUITE','办公套件')+'</div><h2>EX Office</h2><p>'+t('One place for documents, spreadsheets and presentations.','统一的文档、表格与演示工作空间。')+'</p>'+textlink('#product/office-ex',t('Explore the suite','了解套件'))+'</div></div><div class="v2-office-apps">'+components.map(([slug,name,desc])=>'<a href="#product/office-ex" class="v2-office-app"><img src="/brand/v2.1/'+slug+'.webp" alt="" width="152" height="152" loading="lazy"><strong>'+esc(name)+'</strong><small>'+esc(desc)+'</small></a>').join('')+'</div></section>';
}
function homeV2(){
 const stable=products.filter(p=>latest[p.id]).sort((a,b)=>latest[b.id].publishedAt.localeCompare(latest[a.id].publishedAt)).slice(0,3);
 return '<section class="v2-hero"><div class="v2-orbit" aria-hidden="true"><svg viewBox="0 0 1536 440" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hero-spectrum" x1="0" y1=".8" x2="1" y2="0"><stop stop-color="#8055f4" stop-opacity=".70"/><stop offset=".34" stop-color="#39b6ff"/><stop offset=".62" stop-color="#3bdcff"/><stop offset=".85" stop-color="#b984ff"/><stop offset="1" stop-color="#9a54ff"/></linearGradient><linearGradient id="hero-floor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3b7bff" stop-opacity=".24"/><stop offset="1" stop-color="#7257ff" stop-opacity="0"/></linearGradient></defs><path d="M0 312C210 438 405 406 640 332S1092 428 1536 215L1536 440H0Z" fill="url(#hero-floor)"/><path class="v2-glow-line" d="M0 312C210 438 405 406 640 332S1092 428 1536 215" stroke="url(#hero-spectrum)" stroke-width="8" fill="none"/><path d="M0 312C210 438 405 406 640 332S1092 428 1536 215" stroke="url(#hero-spectrum)" stroke-width="3.8" fill="none"/><path d="M0 336C235 454 420 425 665 360S1220 419 1536 246" stroke="url(#hero-spectrum)" stroke-width="1" stroke-opacity=".32" fill="none"/></svg></div><div class="wrap v2-hero-grid"><div class="v2-hero-copy"><div class="v2-kicker"><i></i>'+t('EX SERIES · FOR DEVELOPERS, CREATORS AND TEAMS','EX 系列 · 面向开发者、创作者与团队')+'</div><h1>'+'EX Zone<span class="v2-headline">'+t('A <em>Productive</em> Software Ecosystem','<em>高效</em>的软件生态')+'</span></h1><p>'+t('A modern and practical software suite for development, operations, productivity and collaboration — helping you work more efficiently.','面向开发、运维、办公与协作的现代化软件套件，让工作更高效。')+'</p><div class="actions">'+btn('#products',t('Explore products','探索产品'))+btn('#downloads',t('Download center','下载中心'),'secondary','download')+'</div><div class="v2-hero-meta">'+icon('code')+t('Official repositories','官方仓库')+'<span></span>'+icon('book')+t('Verified release links','已核验发布链接')+'</div></div><div class="v2-stage" aria-label="'+t('Verified software interface captures','已核验软件界面截图')+'"><div class="v2-stage-glow"></div>'+v2Capture(productEvidence['shell-ex']?.screenshot?'shell-ex':'diff-ex','v2-window-back')+v2Capture('design-ex','v2-window-right')+v2Capture(productEvidence['office-ex']?.screenshot?'office-ex':'cdc-ex','v2-window-left')+v2Capture(productEvidence['db-ex']?.screenshot?'db-ex':'diff-ex','v2-window-front')+'<div class="v2-stage-caption">'+t('Actual interface captures · historical / test data','实际界面 · 历史及测试数据')+'</div></div></div></section>'+
 '<section class="wrap v2-strip"><div>'+icon('code')+'<span><strong>'+t('All-in-one ecosystem','一站式软件生态')+'</strong><small>'+t('Development & operations','开发与运维')+'</small></span></div><div>'+icon('monitor')+'<span><strong>'+t('Cross-platform','跨平台')+'</strong><small>'+t('Platform support varies by product','各产品平台支持以发布为准')+'</small></span></div><div>'+icon('download')+'<span><strong>'+t('Open & flexible','开放与灵活')+'</strong><small>'+t('Project sources and licensing','项目源码与许可')+'</small></span></div><div>'+icon('book')+'<span><strong>'+t('Unified resources','统一资源入口')+'</strong><small>'+t('Guides, versions & source','文档、版本与源码')+'</small></span></div></section>'+
 '<section class="wrap v2-section"><div class="v2-section-intro"><div><h2>'+t('Featured Products','精选产品')+'</h2></div>'+textlink('#products',t('View all products','查看全部产品'))+'</div><div class="v2-featured-grid">'+v2Featured('shell-ex',t('INFRASTRUCTURE','基础设施'))+v2Featured(productEvidence['db-ex']?.screenshot?'db-ex':'diff-ex',t('DEVELOPMENT','开发工具'))+v2Featured('office-ex',t('PRODUCTIVITY','高效办公'))+v2Featured('design-ex',t('CREATIVITY','设计创作'))+'</div><p class="v2-evidence-note">'+t('Product imagery shows source-verified historical or test captures; consult release documentation for the current interface and capabilities.','产品画面为已核验的历史或测试截图；当前界面及能力请以官方发布文档为准。')+'</p></section>'+
 '<section class="wrap v2-section"><div class="v2-section-intro"><div><h2>'+t('All EX Applications','全部 EX 软件')+'</h2></div>'+textlink('#products',t('Browse the catalog','浏览产品目录'))+'</div><div class="v2-product-grid">'+['shell-ex','db-ex','office-ex','toolbox-ex','remote-ex','network-ex','cdc-ex','diff-ex','mail-ex','battle-ex','design-ex','execvori-ex','ex-vision'].map(key=>v2Product(find(key))).join('')+'<a class="v2-developer-tile" href="#developers">'+picture('network-core-ex')+'<span><strong>EX Network Core</strong><small>'+t('Shared library & developer resources','公共网络库与开发者资源')+'</small></span>'+icon('arrow')+'</a></div></section>'+
 '<div class="wrap">'+v2Office()+'</div>'+
 '<section class="wrap v2-section"><div class="v2-section-intro"><div><div class="v2-kicker">'+t('RELEASES','版本发布')+'</div><h2>'+t('Stay up to date.','保持最新。')+'</h2><p>'+t('Latest stable releases from the verified GitHub snapshot.','来自已核验 GitHub 快照的最新稳定版本。')+'</p></div>'+textlink('#changelog',t('All releases','全部发布'))+'</div><div class="release-grid">'+stable.map(releaseCard).join('')+'</div></section>';
}

function detailV2(){const html=detail();return id==='office-ex'?html+'<div class="wrap v2-section">'+v2Office()+'</div>':html;}

function v2HeaderSearch(){
 return '<form class="v2-site-search" action="'+esc(routePath('search',undefined,lang))+'" method="get" role="search"><button type="submit" aria-label="'+esc(t('Search EX Series','搜索 EX 系列'))+'"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.5 4.5"/></svg></button><input type="search" name="q" maxlength="200" placeholder="'+esc(t('Search EX Series…','搜索 EX 系列…'))+'" aria-label="'+esc(t('Search EX Series','搜索 EX 系列'))+'" required></form>';
}

function brightCatalogCard(p){
 const shot=productEvidence[p.id]?.screenshot;
 const visual=shot?'<div class="catalog-preview"><img src="'+esc(shot.file)+'" width="'+shot.width+'" height="'+shot.height+'" loading="lazy" alt="'+esc(t(shot.en,shot.zh))+'"></div>':'<div class="catalog-preview empty-preview">'+picture(p.id)+'<span>'+t('Interface preview pending','界面预览待补充')+'</span></div>';
 return '<article class="product-card">'+visual+'<div class="pc-head">'+picture(p.id)+'<b>'+esc(p.name)+'</b></div><p>'+esc(t(p.en,p.zh))+'</p><span class="tag">'+esc(label(p.cat))+'</span><div class="catalog-actions">'+btn('#product/'+p.id,t('Details','详情'),'secondary small','arrow')+btn('#downloads/'+p.id,t('Downloads','下载'),'small','download')+'</div></article>';
}

function downloadOverviewV22(){
 if(document.documentElement.dataset.overview!=='true')return download();
 const allPlatforms=['All','Windows','macOS','Linux','Android','iOS'];
 const rows=products.map(p=>({p,r:latest[p.id]||previewLatest[p.id]}))
  .filter(({r})=>platform==='All'||r?.files.some(f=>f[2]===platform));
 return head(t('Download Center','下载中心'),t('Choose a product and operating system. Installers are sourced from verified official releases.','选择产品及操作系统，安装包来自已核验的官方发布。'),t('DOWNLOADS','软件下载'))+
 '<div class="wrap bodypad"><div class="toolbar"><div class="filters">'+allPlatforms.map(v=>'<button class="filter '+(platform===v?'active':'')+'" data-action="platform" data-value="'+v+'">'+(v==='All'?t('All platforms','全部平台'):v)+'</button>').join('')+'</div></div><div class="panel download-overview"><div class="filelist">'+rows.map(({p,r})=>{const platforms=[...new Set((r?.files||[]).map(f=>f[2]))];return '<div class="filerow download-overview-row">'+picture(p.id)+'<div class="filetitle"><b>'+esc(p.name)+'</b><small>'+esc(t(p.en,p.zh))+'</small></div><div class="download-overview-meta">'+(r?'<span class="chip '+(r.pre?'neutral':'')+'">'+esc(r.tag)+(r.pre?' · '+t('Preview','预览'):'')+'</span><small>'+esc(platforms.join(' · ')||t('No installer listed','未列出安装包'))+'</small>':'<span class="chip neutral">'+t('No verified release','未核验到发布')+'</span>')+'</div>'+btn('#downloads/'+p.id,r?.files.length?t('Downloads','下载'):t('View details','查看详情'),'secondary small','arrow')+'</div>'}).join('')+'</div>'+(rows.length?'':'<div class="empty">'+t('No verified package for this platform.','当前平台暂无已核验安装包。')+'</div>')+'</div><p class="previewnote">'+t('Platform support and file availability vary by project and release.','平台支持及安装包可用情况以各项目发布为准。')+'</p></div>';
}
function brightSearch(){
 return head(t('Search EX Series','搜索 EX 系列'),t('Find products, release information and documentation.','查找产品、发布记录与使用文档。'),t('SEARCH','搜索'))+'<div class="wrap bodypad search-page"><div class="panel"><div class="toolbar" data-pagefind-ignore><input class="search" type="search" data-doc-search placeholder="'+esc(t('Search EX Series…','搜索 EX 系列…'))+'" aria-label="'+esc(t('Search EX Series','搜索 EX 系列'))+'"><div id="doc-search-status" role="status" aria-live="polite"></div></div><div id="doc-search-results" data-pagefind-ignore></div><p class="previewnote">'+t('Search indexes the website pages, not the entire contents of external repositories.','搜索覆盖官网页面，不包含外部仓库的全部文件内容。')+'</p></div></div>';
}
function brightBlog(){
 const rows=history.slice(0,12);
 return head(t('Blog & Updates','博客与更新'),t('Release announcements and verified project updates from the EX software family.','EX 软件系列的版本发布与已核验项目更新。'),t('UPDATES','更新'))+'<div class="wrap bodypad"><section class="blog-intro"><div class="eyebrow">'+t('LATEST RELEASES','最新发布')+'</div><h2>'+t('Follow the EX ecosystem','关注 EX 软件生态')+'</h2><p>'+t('This journal currently shows published GitHub release entries. Editorial articles will appear when published.','当前更新页展示 GitHub 已发布版本记录。原创文章将在正式发布后展示。')+'</p><div class="actions">'+btn('#changelog',t('Release history','完整更新日志'),'secondary','clock')+btn('#products',t('Explore products','探索产品'),'secondary','arrow')+'</div></section><div class="blog-grid">'+rows.map(r=>{const p=find(r.id);return '<article class="panel blog-card"><div class="pc-head">'+picture(p.id)+'<div><b>'+esc(p.name)+'</b><p class="softtext">'+esc(r.date)+'</p></div></div><h3>'+esc(p.name+' '+r.tag)+'</h3><p>'+t('Official published release information and installation assets.','官方已发布的版本信息及安装资源。')+'</p><div class="blog-bottom"><span class="chip '+(r.pre?'neutral':'')+'">'+(r.pre?t('Preview','预览版'):t('Stable release','稳定版'))+'</span>'+textlink(r.url,t('Read release notes','查看发布说明'),true)+'</div></article>'}).join('')+'</div></div>';
}
function docsOverviewV22(){
 if(document.documentElement.dataset.overview!=='true')return docs();
 return head(t('Documentation','使用文档'),t('Guides, setup instructions and verified product resources.','使用指南、安装说明及已核验产品资源。'),t('DOCS','文档'))+'<div class="wrap bodypad"><div class="doclayout">'+sidebar('docs','',t('Product guides','产品指南'))+'<article class="panel"><div class="toolbar" data-pagefind-ignore><input type="search" class="search" data-doc-search aria-label="'+esc(t('Search EX Zone','搜索 EX Zone'))+'" placeholder="'+esc(t('Search documentation…','搜索文档…'))+'"><div id="doc-search-status" role="status" aria-live="polite"></div></div><div id="doc-search-results" data-pagefind-ignore></div><h2>'+t('Getting started','快速开始')+'</h2><p>'+t('Choose an EX product, review its official requirements and select a verified installation package.','选择 EX 产品，了解官方环境要求，选择已核验安装包。')+'</p><div class="docblocks"><a href="#downloads">'+t('Installation packages','下载安装')+'<span>'+t('Browse official releases','浏览官方发布')+'</span></a><a href="#developers">'+t('Developer resources','开发者资源')+'<span>'+t('Repositories and shared libraries','仓库及公共库')+'</span></a></div><h2 class="docs-overview-title">'+t('Product documentation','产品文档')+'</h2><div class="docs-overview-grid">'+products.map(p=>'<a class="doc-product" href="#docs/'+p.id+'">'+picture(p.id)+'<span><strong>'+esc(p.name)+'</strong><small>'+esc(t(p.en,p.zh))+'</small></span>'+icon('arrow')+'</a>').join('')+'</div></article><aside class="side"><h3>'+t('Quick links','快捷入口')+'</h3><a href="#downloads">'+t('Download Center','下载中心')+'</a><a href="#products">'+t('All products','全部产品')+'</a><a href="#changelog">'+t('Release history','发布记录')+'</a><a href="#licenses">'+t('Licenses','许可证')+'</a></aside></div></div>';
}


// Accessible native selects with a custom, non-interactive arrow.
function siteLanguageMode(){
 const saved=window.EXLocale?.preference()||store.get('ex-lang');
 return ['en','zh-CN','zh-TW'].includes(saved)?saved:'auto';
}
function siteLanguageOptions(){
 const resolved=lang==='zh-CN'?'简体':lang==='zh-TW'?'繁體':'EN';
 return [['auto',t('Auto','自动')+' · '+resolved],['en','EN'],['zh-CN','简体中文'],['zh-TW','繁體中文']];
}
function headerSelect(name,value,opts){
 const label=name==='language'?t('Language','语言'):t('Theme','主题');
 return '<span class="header-select header-select-'+esc(name)+'"><select class="select" data-action="'+esc(name)+'" aria-label="'+esc(label)+'">'+opts.map(([v,l])=>'<option value="'+esc(v)+'" '+(v===value?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select><svg class="header-chevron" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></span>';
}
function changeSiteLanguage(value){
 if(!['auto','en','zh-CN','zh-TW'].includes(value))return;
 if(window.EXLocale){window.EXLocale.setPreference(value);return;}
 // Graceful fallback if the early locale script failed to load.
 store.set('ex-lang',value);
 const locale=value==='auto'?lang:value;
 window.location.assign(routePath(route,['product','versions','docs','downloads'].includes(route)&&document.documentElement.dataset.overview!=='true'?id:undefined,locale));
}
