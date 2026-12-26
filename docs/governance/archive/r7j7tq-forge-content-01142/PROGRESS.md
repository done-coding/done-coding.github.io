---
id: "r7j7tq"
title: 发布 forge 0.114.2 内容产物
modules: [forge-site, site-platform]
created: 2026-12-26
source: forge 会话转达（2026-12-26，forge 0.114.2 已发布于 9943449，产物已在该提交上构建）
after: "3z7j7s"
---

# 发布 forge 0.114.2 内容产物

forge 0.114.2 已发布（`done-coding-forge@9943449`），文档新增「使用指南」「升级说明」两个栏目。本批在 forge 仓根运行其 `publish:content` 导出到本仓，按保留规则删除淘汰版本，核验、提交、刷新快照。0.114.0（3z7j7s）尚未推送，与本批一起等授权。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 运行 forge 的 `publish:content` 导出 0.114.2 | 已完成 | `c7996ad` |
| `pnpm content:prune` 删除 0.114.0 | 已完成 | `c7996ad` |
| `pnpm verify`、`pnpm lint` | 已完成 | `c7996ad` |
| 本地预览：首页、两个新栏目、搜索、演示正常 | 已完成 | `c7996ad` |
| 刷新 forge-site、site-platform、根快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `7b73e6f` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。
- 不改 forge 仓的文件，只在其根目录运行导出命令。

## 进度

- 2026-12-26 先导出过 0.114.1（`done-coding-forge@708f7b4`）：`pnpm verify` 报 `guide/kit-flow-recipe` 标题从 h1 跳到 h3，未提交，工作区还原，转 forge 侧修；forge 改发 0.114.2，0.114.1 跳过。
- forge 工作区干净，HEAD 与标签 `v0.114.2` 均为 `9943449`，导出脚本的构建来源核对通过。`0.114.2/` 下 825 个文件，无 `.map`；与 0.114.0 相比 docs 新增 guide（13 页）与 upgrade（16 页，0.101.0 至 0.114.0），原有文档 116 处不同（抽看为清理仓内说法），nav 新增两组，demo 有差异。
- `pnpm verify` 退出码 0（站点测试全部通过）；forge 元数据共用脚本由 176 KB 到 180 KB；搜索索引由 1476 KB 到 1684 KB，预算 2048 KB，余量约 18%。
- `pnpm lint` 首次与 verify 并行跑，ls-lint 因站点测试正在删除的 `apps/cli-site/.vitepress/.temp` 报错；verify 结束后重跑 eslint、prettier、ls-lint 三项，退出码均为 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机静态服务预览 `dist/`）：`/forge/` 显示 0.114.2；两个新栏目 29 页从侧栏逐一点击，地址与标题均正确；搜索「升级到 0.113.0」首条命中对应页；演示 `#/service/desk` 正常；首页与演示控制台无输出，静态服务无 4xx / 5xx。演示相对 0.114.0 的具体变化未逐项验收。
- 快照刷新：forge-site 原五个版本 0.110.1、0.111.0、0.112.0、0.113.0、0.114.0，当前 0.114.0（`fa8fdca`），替换为 0.110.1、0.111.0、0.112.0、0.113.0、0.114.2，当前 0.114.2（`9943449`）；侧栏首组由「演示项目」改为「使用指南」，末组为「升级说明」；根快照 forge-site 行同步；site-platform 中 forge 元数据体积由约 176 KB 改为约 180 KB。旧事实只保留在本文件，历史见 git。

## 收口

内容 `c7996ad`，快照与归档 `7b73e6f`。未完成：无。推送上线由用户授权执行（与 3z7j7s 的 3 个提交一起），线上复查在推送后做。
