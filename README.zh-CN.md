# EX Zone

<img src="assets/ex-brand/icon.png" width="80" height="80" alt="EX Zone logo" />

EX 系列软件统一品牌官网。

**官网：** https://ex-zone.com（尚未部署）

[English](README.md) | 简体中文

## 开发

官网 UI V1.0 已经用户确认并锁定，参见 [视觉规范](DESIGN_LOCK.md) 和 [原始交互设计稿](docs/ui/v1.0/)。

使用 Node.js 24 和已提交的 npm 锁文件。

```sh
npm ci
npm run test
npm run build
npm run dev
```

静态构建生成 168 条多语言路由、原始品牌图标与 Pagefind 搜索索引。`npm run sync:releases` 更新 GitHub 发布快照；`npm run build:refresh` 先更新再构建，常规构建使用仓库内快照，不需要实时 GitHub API。禁止提交令牌。

## 状态

干净依赖安装、测试、Astro/Pagefind 构建及 Wrangler dry-run 已通过。真实产品截图、浏览器验收、详细文档、繁体校对及生产上线门槛尚待完成。尚未部署 Cloudflare。

[实施与验收记录](docs/IMPLEMENTATION.md) · [路线图](docs/ROADMAP.md) · [部署规范](docs/DEPLOYMENT.md)。

各产品的开源协议独立，官网协议及法律信息待确认。

统一品牌资源：[xzcode/ex-brand](https://github.com/xzcode/ex-brand)。
