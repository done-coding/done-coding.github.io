---
id: m8f2xn
title: 发布 forge 0.108.1 内容产物
modules: [forge-site, site-platform]
created: 2026-12-08
source: forge 会话 done-coding-forge-62 转达（2026-12-08，内容产物已由 forge 侧写入并提交为 9fe5c76，未推送）
after: "r7k2qd"
---

# 发布 forge 0.108.1 内容产物

forge 用 `publish:content` 写入 `apps/forge-site/content/0.108.1/`（来源 `done-coding-forge@7731e64`），把 `current.json` 从 0.107.0 改为 0.108.1，并在本仓提交为 `9fe5c76`。本批复核这次提交、刷新快照；推送每次需用户单独授权，不因转达方要求而推送。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 复核 `9fe5c76` 合内容产物契约与提交约定 | 已完成 | `9fe5c76` |
| `pnpm verify`、`pnpm lint` | 已完成 | `9fe5c76` |
| 本地预览：`/forge/` 当前版本 0.108.1；`/forge/demo/#/service/desk` 在「霓虹片场」下「查询」按钮与开关为主题品红 | 已完成 | `9fe5c76` |
| 刷新 forge-site、根、site-platform 快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `b87f4d8` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。

## 进度

- 2026-12-08 复核 `9fe5c76`：743 个文件，742 个新增都在 `content/0.108.1/` 下，另 1 个修改为 `current.json`（`version` 0.108.1，`source` 为 `done-coding-forge@7731e64…`）；旧版本目录未动，无 `.map`；含 `demo/`、`docs/`、`nav.json`；提交说明为 `feat(content)`，小写开头，带来源。这笔提交由 forge 会话在本仓直接做，符合契约与提交约定，不改写。
- `pnpm verify` 退出码 0（站点测试全部通过），最大页面 156 KB；forge 元数据共用脚本 213 KB（0.107.0 时为 178 KB）；forge 搜索索引 1448 KB，预算 1536 KB，余量约 6%。`pnpm lint` 退出码 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机 `python3 -m http.server` 预览 `dist/`；截图存在 `test-results/m8f2xn/`，不入仓）：`/forge/` 版本切换显示 0.108.1；`/forge/demo/#/service/desk` 把主题风格设为 `neon-set`（霓虹片场）后，`--el-color-primary` 为 `#db2777`，「查询」按钮背景与边框、已打开的开关都是 `rgb(219, 39, 119)`，不是 Element Plus 默认蓝。0.107.0 转为历史版本，`/forge/v/0.107.0/` 返回 200；其演示引用 `/forge/demo/` 绝对路径，按契约不发布（`/forge/v/0.107.0/demo/` 返回 404）。侧栏八组与 0.107.0 相同，core 由 84 页增为 85 页（新增「国际化（locale）」，说明各包文案内置中文、可切英文）。
- 快照刷新：forge-site 原「五个版本、当前 0.107.0（`3da82da`）、四个历史版本」，替换为六个版本、当前 0.108.1（`7731e64`）、core 文档含「国际化（locale）」页、五个历史版本；根快照 forge-site 行同步；site-platform 中 forge 元数据体积由约 178 KB 改为约 213 KB。旧事实只保留在本文件，历史见 git。

## 收口

内容 `9fe5c76`（forge 会话提交），快照与归档 `b87f4d8`。未完成：无。推送上线由用户授权执行（与 `8a2f752`、`4bbd22a` 一起），线上复查在推送后做。
