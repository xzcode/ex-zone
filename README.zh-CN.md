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

官网生成 195 条多语言路由与 Pagefind 搜索索引。每次运行 `npm run build` 都会先严格刷新全部已登记公开产品仓库的版本数据，再生成官网；离线开发可使用 `npm run build:static` 构建已有快照。`build:refresh` 保留为兼容入口。已移除定时同步与跨仓库发布通知。禁止提交令牌。

## 状态

干净依赖安装、测试、Astro/Pagefind 构建及 Wrangler dry-run 已通过。真实产品截图、浏览器验收、详细文档、繁体校对及生产上线门槛尚待完成。尚未部署 Cloudflare。

[实施与验收记录](docs/IMPLEMENTATION.md) · [路线图](docs/ROADMAP.md) · [部署规范](docs/DEPLOYMENT.md)。

各产品的开源协议独立，官网协议及法律信息待确认。

统一品牌资源：[xzcode/ex-brand](https://github.com/xzcode/ex-brand)。
