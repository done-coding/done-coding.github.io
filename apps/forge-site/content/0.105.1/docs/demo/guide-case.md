# 一页配置换来了什么

「看它是怎么做出来的」入口下的深案例（`/how/case`）：运行记录（`/flow/runs`）这一页的 `config.tsx` 与 `Index.vue` 并排只读展示，左侧逐条列出这份配置带来的、不用手写的行为（宽窄两档、搜索表单、分页列表、自动刷新、选中与详情、地址栏深链、没跑完的详情自动刷新、三页签、流程组件、页签里的列表），点一条在右侧源码里标出产生它的几行。顶部写这一页的行数（量度数据）。

- 源码经 Vite 的 `?raw` 原文导入，展示的就是仓里的文件，不会与真实文件不一致。
- 每条行为用几个记号指向源码行；`config.spec.ts` 核对每个记号都在当前源码里，运行记录改了、对不上就失败。
- 行为只写 forge 文档里有据可查、在运行记录页能看到的。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 174 | 42.9% | `config.tsx`、`page.route.ts` |
| 页面文件 | 0 | 0.0% | — |
| 粘合 | 0 | 0.0% | — |
| 手写 | 232 | 57.1% | `components/CaseBehaviors.vue`（112）、`components/CaseSource.vue`（68）、`Index.vue`（52） |
| 合计 | 406 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/CaseBehaviors.vue`：手写 112 行；判据：原生元素、插值、v-for、样式。做什么：行为清单：本页行数（量度数据）与逐条行为，点一条选中（手写）
- `components/CaseSource.vue`：手写 68 行；判据：原生元素、插值、v-for、样式、脚本逻辑。做什么：只读源码：行号、标出选中行为对应的行并滚进可视区（手写）
- `Index.vue`：手写 52 行；判据：原生元素、样式。做什么：页面排布：行为与源码左右两栏，窄屏上下排（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 深案例接线：运行记录的源码原文导入（不会与真实文件不一致），行为清单与记号，左右两块与文件页签 | forge 配置与插槽 | `config.tsx`、`page.route.ts` |
| 页面排布：行为与源码左右两栏，窄屏上下排 | 手写 | `Index.vue` |
| 行为清单：本页行数（量度数据）与逐条行为，点一条选中 | 手写 | `components/CaseBehaviors.vue` |
| 只读源码：行号、标出选中行为对应的行并滚进可视区 | 手写 | `components/CaseSource.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered` 关）
└─ 默认插槽（左右两栏，窄屏上下排）
   ├─ `ViewLayout`（`behaviorView`）→ `CaseBehaviors`（components：行数与行为清单，`select` 选中）
   └─ `ViewLayout`（`sourceView`）→ `TabsMain`（`fileTabs`：config.tsx / Index.vue）
      └─ `#config` / `#page` → `CaseSource`（components：行号、标出 `highlight` 的行并滚进可视区）
```
