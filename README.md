# guweigang.com — 愚者（布尔软件 Bullsoft 创始人博客）

基于 [Astro](https://astro.build/) 与 Tailwind CSS 构建，托管于 GitHub Pages（每次推送到 `master` 分支自动编译并发布）。

## 本地开发

```bash
npm install
npm run dev
```

## 新增文章

在 `src/content/blog/2026/`（或按年份目录）新建 Markdown 文件：

```markdown
---
title: "文章标题"
date: 2026-12-06
category: "产品发布" # 可选：产品发布 | 架构演进 | 创始人手记 | 历史归档
tags: ["Bullsoft"]
productTag: "#Bullsoft"
productColor: "blue" # blue | emerald | purple | zinc
readTime: "5 分钟阅读"
description: "一句话摘要"
permalink: "blog/my-post-slug"
---

正文内容...
```

提交并推送到 `master` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）会自动构建静态站点并部署生效。
