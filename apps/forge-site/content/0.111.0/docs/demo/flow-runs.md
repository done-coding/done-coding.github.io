# 运行记录

列出流程的每次运行（`/flow/runs`）：流程、触发方式（手动 / 定时 / 接口 / 调试）、状态（排队 / 运行中 / 成功 / 失败）、开始时间、耗时、步骤数，可按流程、状态、开始日期筛选；列表默认开自动刷新，排队与运行中的记录会自己往前走。选中一条看详情三页签：步骤树（forge-kit-flow 的 `FlowRunBox`，左侧步骤树、点步骤在右侧看它的进料与输出，并行步按支展开，有起止时刻时显示瀑布条）、入参出参（`FlowRunIo` 展示整次运行的入参与出参）、耗时（每步一行，耗时与占整次运行的比例条）。没跑完的那一条，详情工具条的自动刷新会自动打开，跑完自动关上。

后端是浏览器里的模拟后端（MSW），运行为模拟（说明写在页面登记的 `mock` 里，顶栏「模拟数据」标记点开可见）：没有真实的流程引擎，模拟后端按每个流程预设的步骤与时长推算一次运行在查询那一刻跑到了哪一步，进料与输出是拼出来的示例内容，失败是预设的模拟失败。在流程调试页调试过的运行也会出现在这里（触发方式「调试」）。

- 页面级组件选 `AppPageListDetailLayout`：这是一页「列表 + 当前这一条的详情」。
- 详情里一页要三个视图，用 `TabsMain`；三个页签的内容都是 forge 组件或 flow kit 组件，没有手写排版。
- 「耗时」页签另有接口（一次返回全部步骤），用 `ListLayout` 列表展示，占比用 Element Plus 的 `ElProgress`。
- 在「跑通一条生成流程」路径的第 3 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。
- 选中的运行镜像到地址栏 `?id=`（`queryKey`），流程调试跑完点「看这次运行的结果」带着 id 直接进来选中那一次。这一页也是「看它是怎么做出来的」里的深案例。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 253 | 85.8% | `config.tsx`、`page.route.ts` |
| 页面文件 | 42 | 14.2% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 295 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 运行记录列表：按流程、状态、开始日期筛选，状态标签、耗时与步骤数，排队与运行中的记录靠自动刷新推进；选中的运行镜像到 ?id=，可从调试页直达；运行为模拟，说明写在页面登记里 | forge 配置与插槽 | `config.tsx`、`Index.vue`、`page.route.ts` |
| 详情三页签（步骤树、入参出参、耗时）；没跑完的那一条详情自动刷新，跑完自动关 | forge 配置与插槽 | `config.tsx`、`Index.vue` |
| 步骤树与选中步的进料输出（并行支、瀑布条），整次运行的入参与出参 | forge-kit | `Index.vue` |
| 耗时页签：每步耗时与占整次运行的比例条，并行支的子步缩进一级 | forge 配置与插槽 | `config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`
├─ `#top`：`PathSteps`（路径步骤条）
├─ 列表：`listLayoutProps`（搜索：流程 `FormSelect`、状态、开始日期 `ElDatePicker`；列：流程、触发方式、状态 `ElTag`、开始时间、耗时、步骤数；`isAutoRefresh` 默认开；`queryKey` 选中项镜像到 `?id=`）
└─ 详情：`detailApi` + `detailTitle`（`viewLayoutProps`：没跑完时打开自动刷新）→ `#detail`
   └─ `TabsMain`（`detailTabs`）
      ├─ `#steps`：`FlowRunBox`（步骤树 + 选中步的进料与输出）
      ├─ `#io`：`FlowRunIo`（运行入参、运行出参）
      └─ `#timing`：`ListLayout`（`timingProps`：`flowRunTiming`；列：步骤、状态、耗时、占比 `ElProgress`）
```
