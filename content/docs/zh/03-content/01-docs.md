---
title: 文档
description: 为这个类 VitePress 的文档站添加页面。
---

## 文件结构

```text
content/docs/zh/
  01-getting-started/
    index.md            -> /zh/docs/getting-started
    01-installation.md  -> /zh/docs/getting-started/installation
  04-deployment.md      -> /zh/docs/deployment
```

数字前缀决定侧边栏中的**顺序**，并会从 URL 中去掉。文件夹中的 `index.md` 是该分组的页面，其子页面会以卡片形式列在下方。

## Frontmatter

```md
---
title: 安装
description: 克隆仓库并启动开发服务器。
---
```

## 功能

- 可折叠分组的侧边栏
- 带滚动高亮的“本页目录”（来自 `##` 和 `###` 标题）
- 标题锚点、代码块复制按钮
- 上一页 / 下一页链接以及“在 GitHub 上编辑”链接

以 `/` 开头的链接会自动加上当前语言前缀，所以 `[价格](/pricing)` 可以直接使用。
