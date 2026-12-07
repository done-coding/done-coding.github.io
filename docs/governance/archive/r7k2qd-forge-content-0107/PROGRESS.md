---
id: r7k2qd
title: 发布 forge 0.107.0 内容产物
modules: [forge-site, site-platform]
created: 2026-12-08
source: forge 会话 done-coding-forge-62 转达（2026-12-08，内容产物已写入工作区，未提交）
after: "a20950"
---

# 发布 forge 0.107.0 内容产物

forge 用 `publish:content` 写入 `apps/forge-site/content/0.107.0/`（来源 `done-coding-forge@3da82da`），并把 `current.json` 从 0.105.1 改为 0.107.0。本批负责核验、提交、刷新快照。按本仓规则，push 每次需用户单独授权，不因转达方要求上线而推送。内容产物有问题时把报错原文回给 forge 会话，不在本仓手改。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| `pnpm verify`、`pnpm lint` 校验 0.107.0 合契约、站点可构建 | 已完成 | `3a02d91` |
| 显式路径提交 `apps/forge-site/content/` 的两处变动 | 已完成 | `3a02d91` |
| 本地预览：`/forge/docs/a2ui/`、`/forge/docs/plugin-report/`、`/forge/demo/#/other/a2ui` | 已完成 | `3a02d91` |
| 刷新 forge-site、根、site-platform 快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `ada9af9` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。

## 进度

- 2026-12-08 核对工作区：只有 `current.json` 的修改和新增的 `0.107.0/`（741 个文件，无 `.map`），旧版本目录未动。`pnpm verify` 退出码 0（站点测试全部通过），最大页面 158 KB；forge 元数据共用脚本 178 KB（0.105.1 时为 146 KB）；forge 搜索索引 1439 KB，预算 1536 KB，余量约 6%。`pnpm lint` 退出码 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机 `python3 -m http.server` 预览 `dist/`；截图存在 `test-results/r7k2qd/`，不入仓）：`/forge/docs/a2ui/` 标题「A2UI：智能体给出的界面」；`/forge/docs/plugin-report/` 标题「Report：本地事件观察」；侧栏八组依次为 演示项目 / core / agent / flow / a2ui / plugin-theme / plugin-tour / plugin-report。`/forge/demo/#/other/a2ui` 标题「AI 在对话里给出表单」，点「我要申请退款」后，回复逐字输出完毕，对话中渲染出「申请退款」表单（订单号、退款原因单选、金额、补充说明、提交申请）和「这块界面的 A2UI 消息」折叠区，控制台无输出。0.105.1 转为历史版本，在 `/forge/v/0.105.1/` 返回 200；它的演示引用 `/forge/demo/` 绝对路径，按契约不发布（`/forge/v/0.105.1/demo/` 返回 404）。
- 快照刷新：forge-site 原「四个版本、当前 0.105.1（`0a06f2e`）、演示项目 34 页、五组组件文档、三个历史版本」，替换为五个版本、当前 0.107.0（`3da82da`）、演示含「AI 在对话里给出表单」、演示项目 35 页、七组包文档（新增 a2ui、plugin-report）、四个历史版本；根快照 forge-site 行同步；site-platform 中 forge 元数据体积由约 143 KB 改为约 178 KB。旧事实只保留在本文件，历史见 git。

## 收口

内容 `3a02d91`，快照与归档 `ada9af9`。未完成：无。推送上线由用户授权执行（与 a20950 的 4 个提交一起），线上复查在推送后做。
