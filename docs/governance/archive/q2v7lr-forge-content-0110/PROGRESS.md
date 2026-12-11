---
id: q2v7lr
title: 发布 forge 0.110.0 内容产物
modules: [forge-site, site-platform]
created: 2026-12-12
source: forge 会话 done-coding-forge-62 转达（2026-12-12，forge 0.110.0 已发布于 a322502，请站点仓导出并上线）
after: "w5c9jh"
---

# 发布 forge 0.110.0 内容产物

forge 0.110.0 已发布（`done-coding-forge@a322502`）。本批在 forge 仓根运行其 `publish:content` 导出到本仓，核验、提交、刷新快照。推送每次需用户单独授权。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 运行 forge 的 `publish:content` 导出 0.110.0 | 已完成 | `5c61f35` |
| `pnpm verify`、`pnpm lint` | 已完成 | `5c61f35` |
| 本地预览：`/forge/` 当前版本 0.110.0；新增文档页可访问；演示英文菜单为短名、有开屏 | 已完成 | `5c61f35` |
| 显式路径提交 `apps/forge-site/content/` 的两处变动 | 已完成 | `5c61f35` |
| 刷新 forge-site、根、site-platform 快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `bf9a02c` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。
- 本仓不读 forge 源码，只在 forge 仓根运行其导出命令；forge 工作区与构建由 forge 会话负责。

## 进度

- 2026-12-12 forge 主目录 master 起初停在 `4695a30`（0.109.0），未快进到 `a322502`；本仓不动 forge 工作区，回报 forge 会话后由其快进。
- 首次导出写入「版本 0.110.0、796 个文件」，但 `docs/`、`demo/` 与 0.109.0 逐字节相同：forge 的 showcase 构建产物仍是 12-10 为 0.109.0 构建的，导出脚本直接拷贝已有产物。未提交，撤回导出（还原 `current.json`、删除 `0.110.0/`），回报 forge 会话；对方在 `a322502` 上重新构建后再导出。
- 重新导出：797 个文件（`0.110.0/` 下 796 个，另加 `current.json`），无 `.map`，旧版本目录未动；与 0.109.0 相比 docs 7 处、demo 416 处不同，nav 新增「vite（构建期插件）」一页，`demo/index.html` 含开屏节点 `dc-splash`。
- `pnpm verify` 退出码 0（站点测试全部通过），最大页面 160 KB；forge 元数据共用脚本 284 KB（0.109.0 时为 249 KB）；forge 搜索索引 1471 KB，预算 1536 KB，余量约 4%。`pnpm lint` 退出码 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机 `python3 -m http.server` 预览 `dist/`；截图存在 `test-results/q2v7lr/`，不入仓）：`/forge/` 版本切换显示 0.110.0；`/forge/docs/core/src/vite/README.html` 标题「vite（构建期插件）」；演示 `?lang=en#/service/desk` 英文菜单为短名（Cited answers、Visitor desk、Run a workflow、Config payoff 等），徽标 New、3、Updated 完整显示，控制台无输出。开屏节点在页面加载完成后已移除，无头浏览器未截到开屏画面。
- 快照刷新：forge-site 原「七个版本、当前 0.109.0（`4695a30`）、六个历史版本」，替换为八个版本、当前 0.110.0（`a322502`）、演示有开屏、英文菜单短名、core 组含「vite（构建期插件）」页、七个历史版本；根快照 forge-site 行同步；site-platform 中 forge 元数据体积由约 249 KB 改为约 284 KB。旧事实只保留在本文件，历史见 git。

## 收口

内容 `5c61f35`，快照与归档 `bf9a02c`。未完成：无。推送上线由用户授权执行，线上复查在推送后做。
