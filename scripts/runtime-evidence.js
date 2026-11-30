// Source-verified product information. Injected into the approved runtime.
function licenseInfo(p){
 const l=productEvidence[p.id].license;
 return '<p class="softtext">'+esc(t('Repository license','仓库许可证'))+': '+textlink(l.url,t(l.en,l.zh),true)+' · '+esc(t('Checked ','核对日期 ')+l.checkedAt)+'</p>';
}
function mockup(p){
 const shot=productEvidence[p.id].screenshot;
 if(!shot)return '<div class="mock"><div class="mock-head"><b>'+esc(p.name)+' · '+esc(t('Product interface','软件界面'))+'</b></div><div class="empty"><p>'+esc(t('A verified interface capture is not yet available.','暂无已核验的界面截图。'))+'</p>'+btn(GH+p.id,t('View project','查看项目'),'secondary','external',true)+'</div></div>';
 return '<div class="mock"><div class="mock-head"><b>'+esc(p.name)+' · '+esc(t('Historical capture','历史截图'))+'</b></div><img src="'+esc(shot.file)+'" alt="'+esc(t(shot.en,shot.zh))+'" width="'+shot.width+'" height="'+shot.height+'" style="display:block;width:100%;height:auto" /><div class="mock-note">'+esc(t(shot.en,shot.zh))+' · '+textlink(shot.source,t('Source evidence','原始出处'),true)+'</div></div>';
}
function policyPage(title,desc,body){
 return head(title,desc,t('INFORMATION','信息'))+'<div class="wrap bodypad"><div class="panel">'+body+'</div></div>';
}
function privacy(){
 return policyPage(t('Privacy information','隐私信息'),t('Pre-launch information · pending final owner review','上线前信息 · 待所有者最终审核'),
 '<h2>'+t('Website preferences','网站偏好')+'</h2><p>'+t('The current static website stores language and theme choices in your browser’s local storage. It has no account registration, first-party tracking scripts or form submission backend in this build.','当前静态官网将语言和主题偏好保存在浏览器本地存储中。本构建没有账号注册、自有追踪脚本或表单提交后台。')+'</p><h2>'+t('External services','外部服务')+'</h2><p>'+t('Hosting and external repositories or download services may process network request information under their own applicable notices. The production hosting configuration and legal privacy notice are not finalized. This page describes the website build, not the privacy behavior of each EX application.','托管平台、外部仓库及下载服务可能按照各自适用的声明处理网络请求信息。正式托管配置和法律隐私政策尚未最终确定。本页描述官网构建，不代表每款 EX 软件的隐私行为。')+'</p><h2>'+t('Contact and feedback','联系与反馈')+'</h2><p>'+t('For website issues use the EX Zone repository; for product issues use its own repository. Do not post credentials, private files or other sensitive information in public issues.','官网问题请通过 EX Zone 仓库反馈，产品问题请通过对应仓库反馈。不要在公开 Issue 中提交凭据、私有文件或其他敏感信息。')+'</p>'+btn(GH+'ex-zone/issues',t('Website feedback','官网反馈'),'secondary','external',true));
}
function licenses(){
 return policyPage(t('Product licenses','产品许可证'),t('Repository snapshot · 30 Nov 2026','仓库快照 · 2026-11-30'),'<p>'+t('A public repository is not necessarily open source. The following table describes the top-level license found at the pinned repository commit, not a new license grant or an assertion about every historical binary. Third-party components have their own terms.','公开仓库不一定是开源软件。下表记录固定仓库提交中的顶层许可证，不构成新增授权，也不代表所有历史安装包的许可。第三方组件遵循各自条款。')+'</p><div class="filelist">'+products.map(p=>'<div class="filerow">'+picture(p.id)+'<div class="filetitle"><b>'+esc(p.name)+'</b><small>'+esc(t(productEvidence[p.id].license.en,productEvidence[p.id].license.zh))+'</small></div>'+textlink(productEvidence[p.id].license.url,t('Source','出处'),true)+'</div>').join('')+'</div><p class="previewnote">'+t('Website and brand-asset licensing decisions remain pending.','官网及品牌资源许可证决定仍待完成。')+'</p>');
}
function terms(){
 return policyPage(t('Website usage notice','网站使用说明'),t('Pre-launch information · not finalized legal terms','上线前信息 · 非最终法律条款'),'<h2>'+t('Downloads and compatibility','下载与兼容性')+'</h2><p>'+t('Installer links point to official repository releases. A development or preview build is not a guarantee of production stability, platform compatibility or code signing. Check the product documentation and back up important data.','安装包链接指向官方仓库发布。开发版或预览版不代表正式稳定性、平台兼容性或代码签名保证。请查看产品文档并备份重要数据。')+'</p><h2>'+t('Licenses and brand','许可证与品牌')+'</h2><p>'+t('Applicable reuse permissions depend on each product’s published terms. This notice does not create an additional license. The final website legal terms are subject to owner review before launch.','适用的复用权限以各产品公开条款为准。本说明不产生额外授权。正式网站法律条款须经所有者上线前审核。')+'</p>'+btn('#licenses',t('View product licenses','查看产品许可证'),'secondary','arrow')+'<h2>'+t('Feedback','问题反馈')+'</h2>'+btn(GH+'ex-zone/issues',t('Report a website issue','反馈官网问题'),'secondary','external',true));
}
