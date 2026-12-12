---
id: h6t3zb
title: 发布 forge 0.110.1 内容产物
modules: [forge-site, site-platform]
created: 2026-12-12
source: forge 会话 done-coding-forge-62 转达（2026-12-12，forge 0.110.1 已发布于 60b652e，产物已在该提交上重新构建）
after: "q2v7lr"
---

# 发布 forge 0.110.1 内容产物

forge 0.110.1 已发布（`done-coding-forge@60b652e`）。本批在 forge 仓根运行其 `publish:content` 导出到本仓，核验、提交、刷新快照。推送每次需用户单独授权；0.110.0（q2v7lr）尚未推送，与本批一起等授权。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 运行 forge 的 `publish:content` 导出 0.110.1 | 已完成 | `6361d55` |
| `pnpm verify`、`pnpm lint` | 已完成 | `6361d55` |
| 本地预览：`/forge/` 当前版本 0.110.1；演示中不存在的地址进 404 | 已完成 | `6361d55` |
| 显式路径提交 `apps/forge-site/content/` 的两处变动 | 已完成 | `6361d55` |
| 刷新 forge-site、根、site-platform 快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `9bf98d6` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。
- 本仓不读 forge 源码，只在 forge 仓根运行其导出命令。

## 进度

- 2026-12-12 导出前核对：forge 工作区干净，HEAD `60b652e`，showcase 产物目录修改于 12-12 23:11，晚于上一版构建。导出 797 个文件（`0.110.1/` 下 796 个，另加 `current.json`），无 `.map`，旧版本目录未动；与 0.110.0 相比 docs 2 处、demo 192 处不同，nav 相同。
- `pnpm verify` 退出码 0（站点测试全部通过），最大页面 160 KB；forge 元数据共用脚本 320 KB（0.110.0 时为 284 KB）；forge 搜索索引 1471 KB，预算 1536 KB，余量约 4%。`pnpm lint` 退出码 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机 `python3 -m http.server` 预览 `dist/`；截图存在 `test-results/h6t3zb/`，不入仓）：`/forge/` 版本切换显示 0.110.1；演示打开 `#/no-such-page-xyz` 进入 `#/404`，页面显示「找不到页面：/no-such-page-xyz」；`#/service/desk` 正常，页面上没有水印节点，控制台无输出。
- 快照刷新：forge-site 原「八个版本、当前 0.110.0（`a322502`）、七个历史版本」，替换为九个版本、当前 0.110.1（`60b652e`）、八个历史版本；根快照 forge-site 行同步；site-platform 中 forge 元数据体积由约 284 KB 改为约 320 KB。旧事实只保留在本文件，历史见 git。
- 观察：forge 元数据共用脚本随版本数增长（每版约 +35 KB），目前 320 KB，在 `assetKB` 1024 内；搜索索引只含当前版本，余量约 4%。

## 收口

内容 `6361d55`，快照与归档 `9bf98d6`。未完成：无。推送上线由用户授权执行（与 q2v7lr 的 3 个提交一起），线上复查在推送后做。
