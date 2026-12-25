# 生成任务

列出 AI 生成任务，列表默认每 3 秒自动刷新，运行中任务的进度条会跟着推进（工具栏开关可关）。选中一条后右侧（窄屏为抽屉）展示详情，分三个页签：

- **参数**：本次生成用的提示词、模型与额外参数；
- **执行步骤**：forge-kit-flow 的 `FlowRunBox`，左侧步骤树、右侧所选步骤的进料与输出，可单独开自动刷新看运行中的任务；
- **产物**：正文按 Markdown 预览（md-editor-v3），配图点开放大。

三个页签各是 `spaces/` 下的子模块，父页直接把 `#detail` 作用域的当前任务 `id` 与详情成功拉取次数 `fetchSeq` 传下去。页签点开才拉数据；详情重拉（换一条或点详情工具条的刷新）后，只有当前打开的页签跟着重拉，没打开的页签等下次切过去时再拉。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 222 | 61.2% | `config.tsx`、`page.route.ts`、`spaces/outputs/config.tsx`、`spaces/params/config.tsx`、`spaces/steps/config.tsx` |
| 页面文件 | 46 | 12.7% | `Index.vue`、`spaces/steps/TaskSteps.vue` |
| 粘合 | 8 | 2.2% | `spaces/outputs/TaskOutputs.vue`（8） |
| 手写 | 87 | 24.0% | `spaces/outputs/TaskOutputs.vue`（48）、`spaces/params/TaskParams.vue`（39） |
| 合计 | 363 | 100% | |

第三方库（自身代码不计行）：`md-editor-v3`。

手写与粘合的是什么：

- `spaces/outputs/TaskOutputs.vue`：粘合 8 行、手写 48 行；判据：原生元素、插值、v-for、样式。做什么：产物页签：正文预览（第三方成熟库 md-editor-v3）
- `spaces/params/TaskParams.vue`：手写 39 行；判据：插值、v-for。做什么：参数页签：用 Element Plus 描述列表排版（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 列表自动刷新任务状态 | forge 配置与插槽 | `config.tsx` |
| 详情页签与懒加载 | forge 配置与插槽 | `Index.vue`、`config.tsx` |
| 参数页签：用 Element Plus 描述列表排版 | 手写 | `spaces/params/TaskParams.vue` |
| 执行步骤树与节点进出料 | forge-kit | `spaces/steps/TaskSteps.vue` |
| 产物页签：正文预览 | 第三方成熟库 md-editor-v3 | `spaces/outputs/TaskOutputs.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`
├─ 列表：`listLayoutProps`（搜索：关键词、状态；列：任务、类型、状态 `ElTag`、进度 `ElProgress`、流程、创建时间；`isAutoRefresh` 自动刷新）
├─ 详情：`detailApi` + `detailTitle` → `#detail`（作用域 `id`、`data`、`fetchSeq`）
│  └─ `TabsMain`（`detailTabs` / `activeTab`）
│     ├─ `#params` → `TaskParams`（spaces/params：`ViewLayout` + `ElDescriptions`，取 taskParams）
│     ├─ `#steps` → `TaskSteps`（spaces/steps：`ViewLayout` + `FlowRunBox`，取 taskRun）
│     └─ `#outputs` → `TaskOutputs`（spaces/outputs：`ViewLayout` + `MdPreview` / `ImagePreviewTrigger`，取 taskOutputs）
```
