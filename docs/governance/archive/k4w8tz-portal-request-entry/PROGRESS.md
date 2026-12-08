---
id: k4w8tz
title: 门户首页加 request 入口
modules: [portal, site-platform]
created: 2026-12-08
source: 用户 2026-12-08 直接交代
after: "r7k2qd"
---

# 门户首页加 request 入口

在门户首页加一个 request 入口，与 forge、cli 并列，文案取 npm 包描述，链到 npm 上 @done-coding 的 request 系列包或 GitHub 仓。不建产品站，不加 `/request/` 路径。隐私说明和点击事件按现有两个入口的做法补齐。共享骨架：本批不改。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 首页 request 入口、meta description 与导语；隐私说明补点击事件；测试 | 已完成 | `a9867d3` |
| `pnpm verify`、`pnpm lint` 通过；浏览器查看首页（1280、375 宽）与隐私说明 | 已完成 | `a9867d3` |
| 刷新 portal 与根快照，归档本批，`done-coding harness lists` / `check` 通过 | 已完成 | `8ff8535` |
| 收工（不推送） | | |

## 边界

- 分支 master，显式 pathspec 提交，不 push。

## 决策

- **链接目标：GitHub 仓 `https://github.com/done-coding/done-coding-request`。** 2026-12-08 查 npm registry，request 系列共四个包，都是 MIT 许可、出自该仓：`@done-coding/request-base` 1.3.2「请求基本配置」、`request-axios` 1.3.2「请求axios配置」、`request-ofetch` 1.3.2「请求ofetch配置 支持nuxt」、`request-uni` 1.3.3「请求uni配置」。npm 没有能代表整个系列的页面，request-base 包页 README 里指向适配器的链接是仓内相对路径，在 npm 上打不开；该仓是公开仓，根 README 列全了四个包。替代方案是链到 request-base 的 npm 包页，要换时改 `apps/portal/public/index.html` 里的 href 和测试中的断言即可。
- **文案**：「请求基本配置，适配 axios、ofetch（支持 nuxt）、uni」，由四个包的 npm 描述合成，没有加入描述以外的说法；首页导语和 meta description 里称作「request 请求配置」。
- **点击事件**：与现有两个入口一样，用 `data-umami-event`，事件名为 `portal-to-request`。它是外链，Umami 统计脚本会处理带该属性的外链点击。隐私说明里「从门户点击进入产品站的事件」改为写明 forge、cli 文档站和 request 的 GitHub 仓库。

## 进度

- 2026-12-08 改 `apps/portal/public/index.html`（入口、导语、meta description）、`privacy.html`（点击事件描述），`scripts/test-site.mjs` 新增两条断言：入口 href 与事件名，隐私说明含 request 仓库。`pnpm verify` 退出码 0，两条新断言通过，站点测试全部通过；`pnpm lint` 退出码 0。
- 浏览器（cdp-ui 无头 Chrome，本机预览 `dist/`；截图存在 `test-results/k4w8tz/`，不入仓）：首页三个入口依次为 forge `/forge/`、cli `/cli/`、request 指向 GitHub 仓，事件名分别是 `portal-to-forge`、`portal-to-cli`、`portal-to-request`；375 宽度下单列显示，文字正常换行；隐私说明启用版显示新的点击事件描述。
- 未验证：线上 Umami 是否真的收到 `portal-to-request` 事件，要等推送后在 Umami 后台看。
- 快照刷新：portal 业务快照原「入口指向 forge 和 cli」「点击记为 `portal-to-forge`、`portal-to-cli` 事件」，替换为三个入口、request 的链接目标与文案来源、三类点击事件；根快照 portal 行补充三个入口。旧事实只保留在本文件，历史见 git。

## 收口

代码 `a9867d3`，快照与归档 `8ff8535`。未完成：无。未推送。
