# YZC 技术笔记

嵌入式、FPGA 与工程实践的个人博客。使用 Hexo 和 Butterfly。

## 本地预览

使用 Node.js 24：

```sh
npm ci
npm run server
```

打开 `http://localhost:4000/YZC-crypto.github.io/`。在 `source/_posts/` 新增 Markdown 文章，在 `_config.yml` 修改站点信息，在 `_config.butterfly.yml` 修改主题配置。

## 发布

推送到 `main` 后，GitHub Actions 将运行 `npm ci` 和 `npm run build`，并把 `public/` 发布到 GitHub Pages。仓库的 Settings → Pages → Source 应为 GitHub Actions。

首页照片来自 [Unsplash](https://images.unsplash.com/photo-1518770660439-4636190af475)。
