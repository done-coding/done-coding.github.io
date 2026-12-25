---
id: "3z7j7s"
title: 发布 forge 0.114.0 内容产物
modules: [forge-site]
created: 2026-12-25
source: forge 会话转达（2026-12-25，forge 0.114.0 已发布于 fa8fdca，产物已在该提交上构建）
after: "4jqzoe"
---

# 发布 forge 0.114.0 内容产物

forge 0.114.0 已发布（`done-coding-forge@fa8fdca`）。本批在 forge 仓根运行其 `publish:content` 导出到本仓，按保留规则删除淘汰版本，核验、提交、刷新快照。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 运行 forge 的 `publish:content` 导出 0.114.0 | 已完成 | `44a3984` |
| `pnpm content:prune` 删除 0.109.0 | 已完成 | `44a3984` |
| `pnpm verify`、`pnpm lint` | 已完成 | `44a3984` |
| 本地预览：`/forge/` 首页、有改动的文档、演示正常 | 已完成 | `44a3984` |
| 刷新 forge-site、根快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `7f89ec6` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。
- 不改 forge 仓的文件，只在其根目录运行导出命令。

## 进度

- 2026-12-25 forge 工作区干净，HEAD `fa8fdca`，导出脚本的构建来源核对通过。`0.114.0/` 下 796 个文件，无 `.map`；与 0.113.0 相比 docs 2 处不同（core 的 bridge 与 AppSidebar 文档，都新增「小屏自动收起」说明，与 forge 会话所述一致），nav 相同，demo 有差异。
- `pnpm verify` 退出码 0（站点测试全部通过）；forge 元数据共用脚本 176 KB，搜索索引 1476 KB（预算 2048 KB），site-platform 快照不用改。`pnpm lint` 退出码 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机静态服务预览 `dist/`）：`/forge/` 显示 0.114.0；AppSidebar 文档页含「小屏自动收起」；演示首页与 `#/service/desk` 渲染正常，加载后采集控制台无输出，静态服务无 4xx / 5xx。演示在 600px 宽时用底部导航、没有侧栏，看不到「小屏自动收起」的行为，该行为未验收。
- 快照刷新：forge-site 原五个版本 0.109.0、0.110.1、0.111.0、0.112.0、0.113.0，当前 0.113.0（`a2e35e2`），替换为 0.110.1、0.111.0、0.112.0、0.113.0、0.114.0，当前 0.114.0（`fa8fdca`）；根快照 forge-site 行同步。旧事实只保留在本文件，历史见 git。

## 收口

内容 `44a3984`，快照与归档 `7f89ec6`。未完成：无。推送上线由用户授权执行，线上复查在推送后做。
