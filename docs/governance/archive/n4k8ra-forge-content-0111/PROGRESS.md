---
id: n4k8ra
title: 发布 forge 0.111.0 内容产物
modules: [forge-site, site-platform]
created: 2026-12-13
source: forge 会话 done-coding-forge-62 转达（2026-12-13，forge 0.111.0 已发布于 5354848，产物已在该提交上重建）
after: "h6t3zb"
---

# 发布 forge 0.111.0 内容产物

forge 0.111.0 已发布（`done-coding-forge@5354848`）。本批在 forge 仓根运行其 `publish:content` 导出到本仓，核验、提交、刷新快照。推送每次需用户单独授权。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 运行 forge 的 `publish:content` 导出 0.111.0 | 已完成 | `91070bf` |
| `pnpm verify`、`pnpm lint` | 已完成 | `91070bf` |
| 本地预览：`/forge/` 当前版本 0.111.0；演示工作台与 404 正常 | 已完成 | `91070bf` |
| 显式路径提交 `apps/forge-site/content/` 的两处变动 | 已完成 | `91070bf` |
| 刷新 forge-site、根、site-platform 快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `8ed0cdd` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。
- 本仓不读 forge 源码，只在 forge 仓根运行其导出命令。

## 进度

- 2026-12-13 forge 工作区干净，HEAD `5354848`；forge 的导出脚本现会核对构建来源标记（与 HEAD 一致、构建时无未提交改动），本次通过。导出 797 个文件（`0.111.0/` 下 796 个，另加 `current.json`），无 `.map`，旧版本目录未动；与 0.110.1 相比 docs 1 处（core bridge 文档）、demo 418 处不同，nav 相同。转达中提到的随包新文档（conventions.md、app-setup.md、kits.md）不在内容产物的 nav 内，站点不收录，按契约由产品仓决定。
- `pnpm verify` 退出码 0（站点测试全部通过），最大页面 163 KB；forge 元数据共用脚本 356 KB（0.110.1 时为 320 KB）；forge 搜索索引 1474 KB，预算 1536 KB，余量约 4%。`pnpm lint` 退出码 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机 `python3 -m http.server` 预览 `dist/`；截图存在 `test-results/n4k8ra/`，不入仓）：`/forge/` 版本切换显示 0.111.0；演示 `#/service/desk` 正常，不存在的地址进「找不到页面」，控制台无输出。`window.__FORGE__` 在正式构建的演示中不存在，与「开发环境下可用」一致。
- 快照刷新：forge-site 原「九个版本、当前 0.110.1（`60b652e`）、八个历史版本」，替换为十个版本、当前 0.111.0（`5354848`）、九个历史版本；根快照 forge-site 行同步；site-platform 中 forge 元数据体积由约 320 KB 改为约 356 KB。旧事实只保留在本文件，历史见 git。

## 收口

内容 `91070bf`，快照与归档 `8ed0cdd`。未完成：无。推送上线由用户授权执行，线上复查在推送后做。
