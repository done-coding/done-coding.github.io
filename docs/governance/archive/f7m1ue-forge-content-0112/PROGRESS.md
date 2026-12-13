---
id: f7m1ue
title: 发布 forge 0.112.0 内容产物
modules: [forge-site, site-platform]
created: 2026-12-13
source: forge 会话 done-coding-forge-62 转达（2026-12-13，forge 0.112.0 已发布于 beb79d9，产物已在该提交上重建）
after: "n4k8ra"
---

# 发布 forge 0.112.0 内容产物

forge 0.112.0 已发布（`done-coding-forge@beb79d9`）。按惯例每个正式版都更新文档站：本批在 forge 仓根运行其 `publish:content` 导出到本仓，核验、提交、刷新快照。推送每次需用户单独授权；0.111.0（n4k8ra）尚未推送，与本批一起等授权。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 运行 forge 的 `publish:content` 导出 0.112.0 | 已完成 | `9b73c78` |
| `pnpm verify`、`pnpm lint` | 已完成 | `9b73c78` |
| 本地预览：`/forge/` 当前版本 0.112.0；演示工作台与 404 正常 | 已完成 | `9b73c78` |
| 显式路径提交 `apps/forge-site/content/` 的两处变动 | 已完成 | `9b73c78` |
| 刷新 forge-site、根、site-platform 快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `65c5dbc` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。
- 本仓不读 forge 源码，只在 forge 仓根运行其导出命令。

## 进度

- 2026-12-13 forge 工作区干净，HEAD `beb79d9`，导出脚本的构建来源核对通过。导出 797 个文件（`0.112.0/` 下 796 个，另加 `current.json`），无 `.map`，旧版本目录未动；与 0.111.0 相比 docs 1 处（core bridge 文档）、demo 418 处不同，nav 相同。
- `pnpm verify` 退出码 0（站点测试全部通过），最大页面 165 KB；forge 元数据共用脚本 391 KB（0.111.0 时为 356 KB）；forge 搜索索引 1475 KB，预算 1536 KB，余量约 4%。`pnpm lint` 退出码 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机 `python3 -m http.server` 预览 `dist/`）：`/forge/` 版本切换显示 0.112.0；演示 `#/service/desk` 正常，不存在的地址进「找不到页面」，控制台无输出。本版变化在开发期检查接口，正式构建的演示看不到，未单独验收。
- 快照刷新：forge-site 原「十个版本、当前 0.111.0（`5354848`）、九个历史版本」，替换为十一个版本、当前 0.112.0（`beb79d9`）、十个历史版本；根快照 forge-site 行同步；site-platform 中 forge 元数据体积由约 356 KB 改为约 391 KB。旧事实只保留在本文件，历史见 git。

## 收口

内容 `9b73c78`，快照与归档 `65c5dbc`。未完成：无。推送上线由用户授权执行（与 n4k8ra 的 3 个提交一起），线上复查在推送后做。
