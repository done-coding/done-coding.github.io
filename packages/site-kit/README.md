# @done-coding/site-kit

产品站共用的站点基础：VitePress 配置工厂、主题和统计脚本读取。站点只传差异项，不复制这里的代码。

## 用法

```js
// apps/<产品>-site/.vitepress/config.mjs
import { defineProductSite } from "@done-coding/site-kit/product";

export default defineProductSite({
  configUrl: import.meta.url,
  base: "/<产品>/",
  title: "<产品>",
  tagline: "<一句话，只写可核实的事实>",
});
```

```js
// apps/<产品>-site/.vitepress/theme/index.mjs
export { default } from "@done-coding/site-kit/theme";
```

`defineProductSite` 读 `content/` 下的内容产物，校验后生成 `.generated/` 源目录（不进仓）：`current.json` 指向的版本首页在 `<base>`，文档在 `<base>docs/`，演示原样发布到 `<base>demo/`；其余版本目录在 `<base>v/<版本>/`，导航出现版本切换，演示只在不引用 `<base>demo/` 绝对路径时随版本发布。有内容时启用 VitePress 本地搜索，只索引当前版本。缺 `current.json` 时首页显示「文档建设中」，任一版本不合契约时构建失败并说明原因。

`defineSite` 给每页生成 canonical 与 Open Graph，地址取 `site.config.json` 的 `origin`。

本地搜索用 VitePress 自带的 minisearch，按空格和标点分词：中文正文是连续字符，只能按词首匹配，标题和以搜索词开头的分句（以标点分隔）能搜到，分句中间的词搜不到。

## 元数据拆分

配置工厂打开 VitePress 的 `metaChunk`（官方站点配置项，标注 experimental，已在 1.6.4 验证），把页面哈希表和站点数据（含各版本侧栏）放进 `assets/chunks/metadata.<hash>.js`，各页共用并可缓存。不打开时这份数据内联进每个 HTML，随版本数和页数增长：forge 有 4 个版本时约 138 KB，旧版页面也因此超出 `pageKB` 预算。拆出后它计入脚本样式预算 `assetKB`。

风险：experimental 选项可能在 VitePress 升级时改名或改变行为。升级 VitePress 前重跑 `pnpm verify`，并确认页面不再内联 `__VP_HASH_MAP__`、站内跳转正常。要收回时删掉 `product.mjs` 里的 `site.metaChunk = true`，再按需调整 `pageKB`。

## 为什么选 VitePress

- 内容产物的正文是 Markdown，VitePress 直接渲染，不用转换。
- 输出静态文件，支持 `base` 路径，符合每个产品一个 URL 路径的发布方式。
- 基于 Vue，需要在文档里使用 forge 组件时可以直接引入。
- 自带导航、侧栏和本地主题，外壳代码量小。
- MIT 许可证。

`smoke/` 是最小冒烟站点，`fixtures/` 是内容产物样例，都只由 `scripts/test-site.mjs` 使用，不发布。

## 历史版本保留

`content/` 下的版本目录不全部发布：正式版 `x.y.z` 按 `x.y` 归为一个系列，每个系列只留最新一版（如 0.110.1 取代 0.110.0），再取最新的 `KEEP_VERSION_LINES`（5）个系列；当前版本总在其中。非 `x.y.z` 写法（如带预发布后缀）各自成一系列。规则在 `content.mjs` 的 `retainedVersions`，构建只读保留的版本。

原因：产品发版频繁时，每个版本约 800 个文件，仓库和构建时间随版本数增长；共用元数据脚本也带着每个版本的侧栏（forge 每版约 35 KB）。被淘汰版本的地址变为 404。

产品仓导出新版本后运行 `pnpm content:prune` 删除超出规则的目录（`--dry-run` 只列出）；`pnpm verify` 在内容目录有多余版本时失败。要多保留，改 `KEEP_VERSION_LINES`；删掉的目录可从 git 历史找回。

## npm 版本徽章

`defineProductSite` 可选 `packages` 数组，每项为 `{ name, doc? }`：`name` 是合法且不重复的 npm 包名；`doc` 是相对当前版本 `docs/` 的文档路径，可省略 `.md`，目录以 `/` 结尾。提供 `doc` 时文档必须存在，否则构建失败并说明。未传或空数组保持原有行为。

```js
packages: [
  { name: "@done-coding/forge" },
  { name: "done-coding", doc: "packages/cli.md" },
];
```

主题经 `themeConfig.npmPackages` 接收包清单：当前版本首页 hero 下方显示「npm 包」列表，对应文档页正文上方显示徽章，历史版本不显示。徽章图片来自 `https://img.shields.io/npm/v/<name>?logo=npm`，点击在新窗口打开 npm 包页面；构建不请求网络，访客浏览器加载图片时会请求第三方服务，隐私说明同时披露。
