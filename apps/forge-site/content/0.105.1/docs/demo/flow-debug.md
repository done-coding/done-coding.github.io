# 流程调试

调一个流程、一步一步看它怎么跑的页面（`/flow/debug`）。左栏选流程、填入参（主题、语气、目标字数，可打开「模拟失败」），点「开始调试」后停在第一步之前；中间是执行视图（forge-kit-flow 的 `FlowRunBox`）：工具条「单步」执行一步后再停住，「继续」转为自动执行剩余步骤，执行视图打开自动刷新跟着推进，到成功或失败自动停；步骤树选中最新跑到的那一步，右侧看它的进料与输出。右栏是这次调试的单步日志，新的在上面。

后端是浏览器里的模拟后端（MSW），运行为模拟（说明写在页面登记的 `mock` 里，顶栏「模拟数据」标记点开可见）：没有真实的流程引擎，调试运行存在模拟后端的内存里，每步按预设时长推进，进料与输出是示例内容。调试过的运行会出现在运行记录页（触发方式「调试」）。

- 页面级组件选 `AppPage`：调试是一个工作台式的工具页，不是列表或单条详情。
- 逐步推进由模拟后端决定，页面不推算：开始调试拿到运行 id，执行视图（`ViewLayout`）按 id 查状态；「单步」的请求在这一步跑完时返回，「继续」后靠 `ViewLayout` 的自动刷新轮询状态。步骤树只画后端给的状态。
- 日志列表按状态里的日志条数取，与步骤树是同一时刻的数据；条数一变列表重查。
- 入参表单用 `FormSubmitPanel`（`FormMain` 配置 + 内置的校验与提交按钮）。
- 在「跑通一条生成流程」路径的第 2 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。
- 从流程编排「试运行这条流程」进来时带 `?flow=<流程 id>`，入参表单预选这条流程；跑完（成功或失败）执行视图工具条出现「看这次运行的结果」，去运行记录选中这一次。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 242 | 78.8% | `config.tsx`、`page.route.ts` |
| 页面文件 | 65 | 21.2% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 307 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 调试入参：选流程（从流程编排带过来时预选）、主题、语气、目标字数、模拟失败，校验后开始调试；运行为模拟，说明写在页面登记里 | forge 配置与插槽 | `config.tsx`、`Index.vue`、`page.route.ts` |
| 执行视图：按运行 id 取调试状态，工具条单步 / 继续只在暂停时出现，继续后自动刷新跟进、停下或结束自动关；跑完出现「看这次运行的结果」，去运行记录选中这一次 | forge 配置与插槽 | `config.tsx`、`Index.vue` |
| 逐步执行的步骤树：选中最新跑到的一步，右侧看这一步的进料与输出 | forge-kit | `Index.vue`、`config.tsx` |
| 右栏单步日志：窄列表按状态里的日志条数取，与步骤树同一时刻，新的在上；未开始调试时空态 | forge 配置与插槽 | `config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`props`：`contentCentered` 关，`leftWidth` 与 `rightWidth`）
├─ `#top`：`PathSteps`（路径步骤条）
├─ `#left`：`ViewLayout`（`launchView`：标题「调试入参」，只作容器）
│  └─ `FormSubmitPanel`（`launchForm`：流程 `FormSelect`（`?flow=` 预选）、主题、语气、目标字数 `ElInputNumber`、模拟失败 `ElSwitch`；`submitText` 开始调试 → `flowRunDebugStart`）
├─ 默认槽：`ViewLayout`（`runView`：`flowRunDebugState` 取状态，`refreshToken` 随 `runId`；工具条 `leftExtraButtons` 单步、继续，跑完出现「看这次运行的结果」→ `openRun`；`autoRefresh` 在继续后打开）
│  └─ `FlowRunBox`（`stepsProps` 步骤树、`activeKey` 跟到最新一步、`io` 进料与输出）
└─ `#right`：`ListLayout`（`logList`：`flowRunDebugLogs`，`staticQuery` 带 `runId` 与日志条数；列：时间、日志 `ElTag`）；未开始调试时 `ElEmpty`
```
