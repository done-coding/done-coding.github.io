# 流程模板

列出生成内容用的流程模板（名称、节点数、最近运行状态、更新时间），可按关键词搜索。行操作「编排」跳到流程编排页（`/flow-editor?id=`），工具栏「新建流程」进空白编排页。选中一条后详情展示模板说明与最近一次运行的轨迹：forge-kit-flow 的 `FlowRunBox`，左侧步骤树，点步骤在右侧看它的进料与输出。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 129 | 72.5% | `config.tsx`、`page.route.ts` |
| 页面文件 | 21 | 11.8% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 28 | 15.7% | `components/TemplateLastRun.vue`（28） |
| 合计 | 178 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/TemplateLastRun.vue`：手写 28 行；判据：原生元素、插值、样式。做什么：最近一次运行：步骤树与进出料（forge-kit）；最近运行区块的标题与空态排版（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 模板列表、搜索与启停 | forge 配置与插槽 | `config.tsx` |
| 最近一次运行：步骤树与进出料 | forge-kit | `components/TemplateLastRun.vue` |
| 最近运行区块的标题与空态排版 | 手写 | `components/TemplateLastRun.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`
├─ 列表：`listLayoutProps`（搜索：关键词；列：流程、节点数、最近运行 `ElTag`、更新时间、操作 `ActionBtnGroup`「编排」；工具栏「新建流程」）
└─ 详情：`detailApi` + `detailTitle` → `#detail`
   └─ `TemplateLastRun`（components：模板说明 + `FlowRunBox` 最近一次运行）
```
