# 个人笔记汇总

把日常学习与复习笔记整理成纯静态阅读站，兼顾**桌面浏览器全宽双栏阅读**与**手机随时查阅**：点开即读、左侧分类目录、全局关键词搜索、最近阅读恢复、卡片/列表视图切换、深浅色主题、宽表格与代码块横向滚动。**电脑关机时，手机用移动流量也能直接打开公网站点。**

**站点形态：纯静态、无构建步骤、资源全部本地化（不依赖外网 CDN）、无大图/外链字体/前端框架；正文为纯文本 HTML 与内联 SVG，加载轻快。全站使用相对路径，可部署在 GitHub Pages 的 `/repo-name/` 子路径下。**

## 目录结构

```
d:\手机看\
├─ index.html                           首页壳：顶栏、左侧分类目录、全局搜索与笔记列表容器
├─ assets\
│  ├─ notes-data.js                     分类与笔记清单（日常唯一需要维护的数据文件）
│  ├─ library.js                        首页逻辑：左侧分类切换、全局搜索、最近阅读、视图与主题切换
│  ├─ library.css                       首页样式（桌面全宽双栏自适应网格 + 手机抽屉与顶栏快捷条）
│  ├─ note.css                          资料页统一样式（供模板与轻量新页面共用）
│  └─ note.js                           资料页统一脚本：目录高亮、进度条、回顶、复制、深色模式
├─ notes\
│  ├─ _template.html                    资料页模板（新写轻量页面可从这里复制）
│  ├─ tcp-protocol-notes.html           协议 · TCP 协议学习笔记（图解精简版）
│  ├─ tcp-flow-chart.html               协议 · TCP 多线程并发开发流程图
│  ├─ udp-protocol-notes.html           协议 · UDP 协议与开发流程（图解精简版）
│  ├─ http-protocol-notes.html          协议 · HTTP 协议笔记
│  ├─ https-protocol-notes.html         协议 · HTTPS / TLS 握手与性能优化笔记（九篇专题）
│  ├─ http-protocol-notes.md            HTTP 笔记的 Markdown 源稿（仅存档，未被站点引用）
│  ├─ cn-overview-notes.html            计算机网络 · 第 1 章 计算机网络基础概述（图解）
│  ├─ cn-physical-layer-notes.html      计算机网络 · 第 2 章 物理层笔记（图解）
│  ├─ cn-datalink-layer-notes.html      计算机网络 · 第 3 章 数据链路层笔记（图解）
│  ├─ cn-dns-cdn-notes.html             计算机网络 · 应用层 DNS 域名系统与 CDN 调度（图解）
│  ├─ mysql-notes.html                  MySQL · 数据库操作笔记（九篇合集）
│  ├─ mysql-index-notes.html            MySQL · 索引与底层结构笔记
│  ├─ sql-optimization-notes.html       MySQL · SQL 性能优化与调优实战笔记
│  ├─ mysql-stored-procedure-notes.html MySQL · 存储过程、触发器与视图笔记
│  ├─ mysql-lock-notes.html             MySQL · 锁机制与并发控制笔记
│  ├─ mysql-innodb-notes.html           MySQL · InnoDB 存储引擎底层原理笔记
│  ├─ mysql-admin-tools-notes.html      MySQL · 管理与常用工具笔记（7.1 ~ 7.2）
│  └─ linux-notes.html                  Linux · 常用命令与系统基础笔记
└─ README.md                            本说明书
```

**可扩展性：** 首页不手写静态卡片，所有分类与笔记元数据集中在 [assets/notes-data.js](assets/notes-data.js)。左侧目录、手机端分类快捷切换条、分类计数与全局搜索都会自动从该文件生成。新增一篇笔记 = 放入 HTML 文件 + 追加一条数据；新增一个分类 = 在 `CATEGORIES` 数组里加一行。

全站页面均已加 `<meta name="robots" content="noindex, nofollow">`，尽量不被搜索引擎收录。注意：这**不能阻止**任何拿到链接的人访问，公网托管的内容本质上是公开的。

## 怎么打开和阅读

### 公网访问（主要方式）

已部署在 GitHub Pages，**电脑关机、手机用移动流量**都能直接打开：

> **https://fo0o0o0l.github.io/reading-library/**

仓库地址：`https://github.com/fo0o0o0l/reading-library`（公开仓库）。

### 本地预览（可选，用于发布前检查）

在电脑上进入 `d:\手机看`，启动静态服务（Python 或 Node 任选其一）：

```powershell
# Python
python -m http.server 8000 --bind 0.0.0.0

# 或者 Node
npx --yes http-server . -p 8000 -a 0.0.0.0
```

电脑浏览器访问 `http://localhost:8000` 即可预览。如果需要用手机连**同一个 Wi-Fi** 预览，执行 `ipconfig` 查「无线局域网适配器 WLAN」下的 `IPv4 地址`（如 `192.168.1.23`），手机浏览器访问 `http://192.168.1.23:8000`。首次启动时 Windows 防火墙弹窗选择「允许访问」（专用网络）即可。

## 新增分类与笔记

### 一、新增一个左侧分类目录

打开 `assets/notes-data.js`，在 `window.CATEGORIES` 数组里追加一个对象：

```js
{
  id: 'redis',                      // 分类唯一标识（英文小写/短横线）
  name: 'Redis',                    // 左侧目录与页头显示的名称
  desc: '数据结构、持久化、主从与哨兵',  // 分类页副标题简介（可选）
  icon: 'db',                       // 内置图标：net | db | sys | algo | flow | code | book | def
  tone: 'db'                        // 主题色：net | db | sys | algo | def
}
```

如需修改首次打开首页时默认停留在哪个分类，修改同文件顶部的 `window.LIBRARY_CONFIG.defaultCategory`（填分类 `id` 或 `'all'`）。

### 二、准备笔记页面

有两种方式：

1. **导入现成独立 HTML 笔记**（推荐，如自带侧栏和 SVG 图解的笔记）：
   - 将文件放到 `notes/` 下，命名为英文短横线格式（如 `notes/redis-basics-notes.html`）。
   - 补充 `<meta name="robots" content="noindex, nofollow">` 与 `viewport-fit=cover`。
   - 在顶部或侧栏加入返回首页链接 `<a class="lib-back" href="../index.html">← 返回笔记汇总</a>`（并在 `@media print` 中隐藏）。
   - 若同系列笔记之间互相链接，统一改为相对路径（如 `./xxx.html`）。
2. **用统一模板新建轻量笔记**：
   - 复制 `notes/_template.html` 并重命名，全局替换 `TODO` 处（`data-note-key`、标题、摘要、侧栏 `#toc` 与 `<article>` 正文）。
   - 样式和交互由 `assets/note.css` 与 `assets/note.js` 统一提供：章节用 `h2`/`h3` 配合目录 `data-target`，表格包一层 `<div class="table-wrap">`，代码块用 `.codeblock`，提示块用 `.callout`。

### 三、在数据清单里登记

打开 `assets/notes-data.js`，在 `window.NOTES` 数组里追加一条记录（不用改 `index.html`）：

```js
{
  id: 'redis-basics',
  category: 'redis',
  title: 'Redis 核心数据结构与持久化笔记',
  kicker: 'Redis · 底层原理',
  desc: '一句话摘要，会显示在卡片上，也会被全局搜索命中。',
  href: 'notes/redis-basics-notes.html',
  tags: ['Redis', '数据结构', 'RDB', 'AOF'],
  added: '2026-12-07',
  minutes: '约 20 分钟'
}
```

保存后首页会自动完成：归入对应左侧分类、按 `added` 倒序排列卡片、更新分类计数、纳入全局实时检索。

### 四、本地核对后再发布

本地打开首页确认：分类目录出现、卡片排版正常、搜索能命中、正文目录跳转正常、返回首页入口有效，然后按下一节提交推送。

## 发布到公网

本站通过 **GitHub Pages** 发布（仓库 `fo0o0o0l/reading-library`，`main` 分支根目录，公网地址 `https://fo0o0o0l.github.io/reading-library/`）。站点使用相对路径，如以后改仓库名，子路径会自动适配，无需改代码。

### 以后新增或修改笔记后怎么重新发布

在 `d:\手机看` 下执行：

```powershell
git add -A
git commit -m "Add notes: 新笔记标题"
git push
```

GitHub Pages 会自动重新部署，通常 1–2 分钟生效。

### 更新后页面没变化？（缓存处理）

GitHub Pages 给静态资源下发 `Cache-Control: max-age=600`，浏览器可能缓存旧版首页或脚本最多 10 分钟。按顺序处理：

1. **等 1–2 分钟再刷新**：等待 Pages 部署完成。
2. **强制刷新**：电脑按 `Ctrl + F5`（Mac 为 `Cmd + Shift + R`）；手机清除网站缓存或用无痕窗口打开。
3. **改版本号**（更新了样式、脚本或数据清单时推荐）：把 `index.html` 中 4 处 `?v=` / `asset-version` 改成新值（例如 `20261207c`），推送后浏览器会立即拉取新资源：

```html
<meta name="asset-version" content="20261207c">
<link rel="stylesheet" href="assets/library.css?v=20261207c">
<script src="assets/notes-data.js?v=20261207c"></script>
<script src="assets/library.js?v=20261207c"></script>
```

> 数据文件 `assets/notes-data.js` 是分类与卡片的唯一来源。判断线上是否已更新，可直接打开 <https://fo0o0o0l.github.io/reading-library/assets/notes-data.js> 查看最新条目。

### 首次发布（已完成，供重装参考）

```powershell
git init -b main
git add -A
git commit -m "Initial personal notes hub"
git remote add origin https://github.com/fo0o0o0l/reading-library.git
git push -u origin main
```

然后在仓库 **Settings → Pages** 中选择 `Deploy from a branch`、`main`、`/ (root)` 即可。

### 备选：Vercel

```powershell
npx --yes vercel login
npx --yes vercel --prod
```

授权后会自动输出公网地址；后续更新重新运行 `npx --yes vercel --prod` 即可。

## 说明与注意

- **公网 = 公开**：托管在 GitHub Pages / Vercel 的站点，任何拿到链接的人都能访问。`noindex` 只是降低被搜索引擎收录的概率，不等于访问控制，请勿放入密码、密钥或公司内部敏感资料。
- **零依赖纯静态**：无后端、无数据库、无构建流程，新增笔记无需安装任何依赖。
- **桌面与手机兼顾**：桌面端左侧固定分类目录、右侧自适应多列卡片；手机端自动切换为抽屉目录 + 顶部快捷分类条，单手滑动即可切换。
- **状态本地保存**：深浅色主题、卡片/精简列表视图偏好以及最近阅读记录均保存在浏览器 `localStorage` 中；同一次浏览会话内从笔记返回首页会自动停留在原分类。
