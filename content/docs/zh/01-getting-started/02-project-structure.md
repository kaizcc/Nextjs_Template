---
title: 项目结构
description: 各部分代码都在哪里。
---

```text
content/
  docs/<locale>/...     Markdown 文档（就是本站！）
  blog/<locale>/...     Markdown 博客文章
src/
  config.ts             站点名称、链接、默认主题
  app/
    globals.css         设计变量与 Markdown 样式
    [locale]/(site)/    首页、价格、常见问题、博客、文档
    [locale]/auth/      纯视觉的登录 / 注册
    [locale]/dashboard/ 控制台演示
  components/           页头、页脚、切换器、效果图...
  components/ui/        Button、Dropdown、Tile、图标...
  i18n/                 语言配置与词典
  lib/                  Markdown 加载器、主题工具
```

## 服务端与客户端

页面都是在构建时渲染的**服务端组件**。只有可交互的部分 —— 下拉菜单、主题切换、价格切换、文档侧边栏 —— 才是客户端组件，从而保持 JavaScript 体积很小。
