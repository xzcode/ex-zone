import {repositorySlug} from './release-data.mjs';
import evidence from '../data/product-evidence.json' with { type: 'json' };
export const SITE='https://ex-zone.com';
export const LANGS=['en','zh-CN','zh-TW'];
export function localizedPath(path,lang){
 const clean=path.replace(/^\/?(?:zh-cn|zh-tw)(?:\/|$)/,'').replace(/^\/+|\/+$/g,'');
 const joined=[lang==='en'?'':lang.toLowerCase(),clean].filter(Boolean).join('/');
 return '/'+(joined?joined+'/':'');
}
export function canonical(path,lang){return new URL(localizedPath(path,lang),SITE).href}
const titleByRoute={
 blog:['Blog & Updates','博客与更新','部落格與更新'],search:['Search','搜索','搜尋'],
 home:['EX Zone · EX software family','EX Zone · EX 系列软件','EX Zone · EX 系列軟體'],
 products:['Products','产品目录','產品目錄'],product:['Product','产品介绍','產品介紹'],
 downloads:['Downloads','软件下载','軟體下載'],versions:['Version history','历史版本','歷史版本'],
 docs:['Documentation','使用文档','使用文件'],changelog:['Release history','更新日志','更新日誌'],
 developers:['Developer center','开发者中心','開發者中心'],about:['About EX Zone','关于 EX Zone','關於 EX Zone'],
 preferences:['Appearance & language','外观与语言','外觀與語言'],privacy:['Privacy information','隐私信息','隱私資訊'],
 licenses:['Product licenses','产品许可证','產品授權條款'],terms:['Website usage notice','网站使用说明','網站使用說明']
};
export function metadata(page){
 const langIndex=LANGS.indexOf(page.lang);
 if(langIndex<0||!titleByRoute[page.route])throw Error('Unknown SEO route/locale: '+page.path);
 const hasProduct=/^(?:products|downloads|docs)\/[^/]+/.test(localizedPath(page.path,'en').slice(1));
 const name=hasProduct?evidence[page.product]?.name:'';
 const title=page.route==='home'?titleByRoute.home[langIndex]:[name,titleByRoute[page.route][langIndex],'EX Zone'].filter(Boolean).join(' · ');
 const description=[
  'Explore the EX software family, official repositories, verified release links and product documentation.',
  '探索 EX 系列软件、官方仓库、已核对的发布链接与产品文档。',
  '探索 EX 系列軟體、官方倉庫、已核對的發布連結與產品文件。'
 ][langIndex];
 const subject=name?name+' — '+titleByRoute[page.route][langIndex]+'. ':'';
 return {title,description:subject+description,url:canonical(page.path,page.lang),alternates:LANGS.map(lang=>({lang,url:canonical(page.path,lang)})),image:new URL(name?(repositorySlug(page.product)==='ex-diff'?'/brand/v2.4/ex-diff.png':repositorySlug(page.product)==='ex-remote'?'/brand/v2.6/ex-remote.png':repositorySlug(page.product)==='ex-commander'?'/brand/v2.7/ex-commander.png':'/brand/v2.1/'+repositorySlug(page.product)+'.png'):'/brand/v2.2/ex-zone-social.png',SITE).href};
}
