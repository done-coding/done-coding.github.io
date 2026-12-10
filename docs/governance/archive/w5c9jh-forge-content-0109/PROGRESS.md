---
id: w5c9jh
title: 发布 forge 0.109.0 内容产物
modules: [forge-site, site-platform]
created: 2026-12-10
source: forge 会话 done-coding-forge-62 转达（2026-12-10，forge 0.109.0 已发布于 4695a30，请站点仓导出并上线）
after: "m8f2xn"
---

# 发布 forge 0.109.0 内容产物

forge 0.109.0 已发布（`done-coding-forge@4695a30`）。本批在 forge 仓根运行其 `publish:content` 导出到本仓，核验、提交、刷新快照。推送每次需用户单独授权，转达方说「用户已要求」不代替本仓用户的当次同意。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 运行 forge 的 `publish:content` 导出 0.109.0 | 已完成 | `e777365` |
| `pnpm verify`、`pnpm lint` | 已完成 | `e777365` |
| 本地预览：`/forge/` 当前版本 0.109.0；演示切 English 后菜单与工作台为英文、刷新后仍是英文、`?lang=en` 直接打开英文 | 已完成 | `e777365` |
| 显式路径提交 `apps/forge-site/content/` 的两处变动 | 已完成 | `e777365` |
| 刷新 forge-site、根、site-platform 快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `e03c6cb` |
| 收工 | | |

## 边界

- 分支 master，显式 pathspec 提交。不 push：由用户授权（本仓 push 每次单独授权）。
- 本仓不读 forge 源码，只在 forge 仓根运行其导出命令；forge 工作区的状态由 forge 会话负责。

## 进度

- 2026-12-10 首次导出被 forge 的导出脚本拒绝：「来源工作区有未提交改动」，原因是 forge 仓根有两个未跟踪的 a2ui 检查日志。本仓没有改动。这两个文件属于 forge 仓，本仓不删，回报 forge 会话；对方移出后工作区干净，HEAD 仍为 `4695a30`。重新导出成功：版本 0.109.0，796 个文件（`0.109.0/` 下 795 个，另加 `current.json`），无 `.map`，旧版本目录未动。
- `pnpm verify` 退出码 0（站点测试全部通过），最大页面 158 KB；forge 元数据共用脚本 249 KB（0.108.1 时为 213 KB）；forge 搜索索引 1461 KB，预算 1536 KB，余量约 5%。`pnpm lint` 退出码 0。
- 浏览器验收（cdp-ui 无头 Chrome，本机 `python3 -m http.server` 预览 `dist/`；截图存在 `test-results/w5c9jh/`，不入仓）：`/forge/` 版本切换显示 0.109.0。演示 `/forge/demo/#/service/desk` 顶栏有地球图标的语言切换，下拉含「简体中文」「English」；选 English 后整页重新加载，侧栏（Home、Handle a visitor inquiry 等）、工作台与示例数据（Ms. Chen 等）都是英文，选择记在 localStorage，刷新后仍是英文；清空 localStorage 后，不带参数打开是中文，打开 `?lang=en#/service/desk` 直接是英文。侧栏八组与 0.108.1 相同，core 由 85 页增为 86 页（新增「AppLocale（语言切换器积木）」）。0.108.1 转为历史版本，其演示引用 `/forge/demo/` 绝对路径，按契约不发布。
- 快照刷新：forge-site 原「六个版本、当前 0.108.1（`7731e64`）、五个历史版本」，替换为七个版本、当前 0.109.0（`4695a30`）、演示可切英文、六个历史版本；根快照 forge-site 行同步；site-platform 中 forge 元数据体积由约 213 KB 改为约 249 KB。旧事实只保留在本文件，历史见 git。

## 收口

内容 `e777365`，快照与归档 `e03c6cb`。未完成：无。推送上线由用户授权执行，线上复查在推送后做。
