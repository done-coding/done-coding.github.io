---
id: "j4t9sx"
title: 发布 forge 0.116.0 内容产物
modules: [forge-site, site-platform]
created: 2027-01-01
source: forge 会话转达（2027-01-01，forge 0.116.0 已发布于 8bca776，产物已按该提交构建）
after: "c8x3wn"
---

# 发布 forge 0.116.0 内容产物

forge 0.116.0 已发布（`done-coding-forge@8bca776`，标签 `v0.116.0`）。本批在 forge 仓根运行其 `publish:content` 导出到本仓，按保留规则删除淘汰版本，首页补登记已公开的 A2UI 包，核验、提交、刷新快照。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 运行 forge 的 `publish:content` 导出 0.116.0 | 已完成 | `a4f5120` |
| `pnpm content:prune` 删除 0.111.0 | 已完成 | `a4f5120` |
| 首页包列表登记 `@done-coding/forge-kit-a2ui`，测试的徽章数 13 改 14 | 已完成 | `a4f5120` |
| `pnpm verify`、`pnpm lint` | 已完成 | `a4f5120` |
| 预览：首页、使用指南、升级说明、新增页、搜索、演示正常 | 已完成 | `a4f5120` |
| 刷新 forge-site、site-platform、根快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `a080cbe` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：本仓已接入经 Gitea 放行的发布流程，推到 GitHub 由用户在那边确认后进行。
- 不改 forge 仓的文件，只在其根目录运行导出命令。
- 构建、检查、lint 与浏览器验收不在本机跑，放远端工作机的独有目录，跑完删除。

## 进度

- 2027-01-01 forge 工作区干净，HEAD 与标签 `v0.116.0` 一致，构建来源的提交号相同且无未提交改动；npm 官方源抽查 `forge`、`forge-kit-a2ui`、`forge-plugin-theme-mobile` 的 `latest` 均为 0.116.0。`0.116.0/` 下 833 个文件，无 `.map`；与 0.115.0 相比 nav 多「AiMarkdown（内部件 · 仅 API）」和 `upgrade/0.116.0.md` 两页，其余为既有页面的内容更新。
- 远端（Linux，Node 24）`pnpm verify` 退出码 0，`pnpm lint` 退出码 0；forge 元数据共用脚本 190 KB，搜索索引 1769 KB（预算 2048 KB）。
- 浏览器验收（cdp-ui 无头 Chrome，远端静态服务预览 `dist/`）：`/forge/` 显示 0.116.0、14 个徽章、助手按钮在；使用指南 14 页、升级说明 19 页从侧栏逐一点击，地址与标题均正确；AiMarkdown 页可打开且侧栏有入口；搜索「升级到 0.116.0」首条命中对应页；演示 `#/service/desk` 正常；首页与演示控制台无输出，静态服务无 404。门户首页等待就绪超过 20 秒，随后内容正常，原因未查（与前几批相同）。
- 快照刷新：forge-site 原五个版本 0.111.0、0.112.0、0.113.0、0.114.3、0.115.0，当前 0.115.0（`e4bc875`），替换为 0.112.0、0.113.0、0.114.3、0.115.0、0.116.0，当前 0.116.0（`8bca776`）；升级说明 18 页改为 19 页（0.101.0 至 0.116.0），首页徽章 13 个改为 14 个；site-platform 的 forge 元数据约 185 KB 改为约 190 KB；根快照同步。旧事实只保留在本文件，历史见 git。

## 收口

内容 `a4f5120`，快照与归档 `a080cbe`。未完成：无。线上复查在用户放行上线后做。
