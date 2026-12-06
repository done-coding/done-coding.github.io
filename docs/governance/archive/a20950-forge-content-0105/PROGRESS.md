---
id: a20950
title: 发布 forge 0.105.1 内容产物与演示项目
modules: [forge-site, site-platform]
created: 2026-12-07
source: 用户 2026-12-07 直接交代（内容产物已由 forge 导出到工作区，未提交）
after: ""
---

# 发布 forge 0.105.1 内容产物与演示项目

`apps/forge-site/content/0.105.1/`（含新演示应用）与指向它的 `current.json` 已在工作区，本批核验并提交，刷新快照。内容产物有问题不在本仓手改，调 `site.config.json` 预算先问用户。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| `pnpm verify`、`pnpm lint`；不过则查明原因 | 已完成 | `e774742` |
| 显式路径提交 `apps/forge-site/content/` 的两处变动 | 已完成 | `9b363b3` |
| 刷新 forge-site（及受影响的 site-platform、根）快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `21913fb` |
| 本地预览：`/forge/demo/` 演示首页、`/forge/docs/` 侧栏「演示项目」分组、`/forge/v/0.102.0/` 旧版文档 | 已完成 | `9b363b3` |
| 收工（不推送，推送由用户另行授权） | | |

## 边界

- 分支 master，显式 pathspec 提交，不 push。

## 决策

- **单页超预算的处理：启用 VitePress `metaChunk`（用户 2026-12-07 选定）。** 原因：VitePress 默认把页面哈希表（约 72 KB）和含各版本侧栏的站点数据（约 66 KB）内联进每个 HTML，随版本数和页数增长；加入 0.105.1 后 18 个页面超过 `pageKB` 256，其中 12 个是内容未变的 0.100.1 / 0.100.2 / 0.102.0 页面，内容产物本身没有问题。替代方案：调高 `pageKB`（以后每加一个版本都会再逼近预算）。`metaChunk` 是官方站点配置项，标注 experimental，已在 1.6.4 验证；收回方式是删除 `packages/site-kit/product.mjs` 的 `site.metaChunk = true`，再按需调整 `pageKB`。风险和升级时要做的检查写在 site-kit README「元数据拆分」。

## 进度

- 2026-12-07 首轮 `pnpm verify` 退出码 1（check-site 报 18 个页面超过 256 KB，最大 295 KB）；`pnpm lint` 退出码 0。拆解 `dist/forge/v/0.102.0/docs/core/src/bridge/docs/README.html`（285 KB）：内联元数据脚本 138 KB。
- 在 site-kit 打开 `metaChunk`，新增测试「站点元数据拆成共用脚本、不内联进页面」（forge、cli 夹具构建均断言）。`pnpm verify` 退出码 0（站点测试全部通过），最大页面降到 155 KB；`metadata.<hash>.js` 在 forge 为 146 KB，在 cli 为 7 KB。`pnpm lint` 退出码 0。
- 提交内容产物时 lint-staged 对暂存文件运行 eslint --fix / prettier --write。`.prettierignore` 和 `.eslintrc.cjs` 都忽略 `apps/*-site/content/`，内容产物没有被改写。产物中没有 `.map` 文件。
- 浏览器验收（cdp-ui 无头 Chrome，用本机 `python3 -m http.server` 预览 `dist/`；截图存在 `test-results/a20950/`，不入仓）：`/forge/demo/` 自动进入 `#/home`，标题「AI 内容工作室」，首页三步引导和左侧菜单正常，控制台无输出；`/forge/docs/` 侧栏六组依次为 演示项目 / core / agent / flow / plugin-theme / plugin-tour，页面里不再内联 `__VP_HASH_MAP__`，`window.__VP_HASH_MAP__` 已由共用脚本加载；从侧栏点「改一处要动几行」走客户端路由进入 `docs/demo/guide-cost.html`，页内全局变量保留；`/forge/v/0.102.0/` 显示历史版本首页（说明演示不在历史版本发布），「阅读文档」进入 `v/0.102.0/docs/core/`，侧栏五组齐全；`/forge/`、`/forge/demo/visitor.html`、`/forge/v/0.100.1/`、`/forge/v/0.100.2/` 均返回 200。
- 观察：在历史版本页面，版本下拉的标题仍显示「版本 0.105.1」。这是现有设计（标题取当前版本，靠 activeMatch 高亮所在版本），不是本批引入的，未改。
- 风险记录：forge 搜索索引 1414 KB，`searchIndexKB` 预算 1536 KB，余量约 8%；下一次 forge 内容增长可能触线。
- 快照刷新：forge-site 原「0.100.1、0.100.2、0.102.0 三个版本，当前 0.102.0（`0daee92`），演示左侧示例菜单完整（89 个示例页），两个历史版本只发布文档」，替换为四个版本、当前 0.105.1（`0a06f2e`）、演示为「AI 内容工作室」应用及文档侧栏「演示项目」分组；根快照 forge-site 行同步替换；site-platform 技术快照补充 `metaChunk` 事实。旧事实只保留在本文件，历史见 git。

## 收口

站点修复 `e774742`，内容 `9b363b3`，快照与归档 `21913fb`。未完成：无。未推送。
