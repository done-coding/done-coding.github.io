# 文档管理

知识库的文档列表（`/knowledge/docs`）。左栏按名称、状态筛选文档，解析状态（排队 → 解析中 → 完成 / 失败）随轮询推进；选中一份，右侧是文档信息与切片统计（切片数、字数、累计命中、命中最多的切片），工具条可去切片查看页或删除（带确认）；列表工具栏「上传文档」拉起页面私有弹窗。后端是浏览器里的模拟后端（MSW 内存数据，刷新即复位）：上传只把文件留在浏览器本地，解析是定时推进的状态，md / txt 按空行切片、pdf / docx 给占位切片，不具备真实的文档解析与向量化能力。

- 页面级组件选 `AppPageListDetailLayout`，`mode` 自动档：宽屏分栏、窄屏抽屉；分栏时只留名称、状态、切片数三列。
- 列表默认开自动刷新：新上传的文档要靠轮询看到状态推进；工具栏开关仍可手动关。
- 详情没走 `detailApi`：统计放在空间 `DocStats` 里自取数，令牌带上列表行的状态与切片数，解析完成那次轮询一到就重拉，统计随之出现。
- 身份：上传、删除要 `knowledgeManage` 权限码。按钮都是 `ActionBtnGroup` 配置，配置项没有权限键，用 `show` 按权限过滤。
- 上传只有本页用，是页面私有弹窗：配置的 `modals` 交给页面容器，页面文件经 `v-model:modalRemote` 拿遥控器（`definePageModal` 声明、本页名字表 `PageModalMap`，页面文件用 `usePageModalRemote` 取遥控器与受检的 `open`，名字写错类型检查即报）。窗口跨过分栏阈值换形态时，打开着的上传弹窗不关。
- 在「回答带引用来源的问题」路径的第 3 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 330 | 63.2% | `config.tsx`、`modals/upload/config.tsx`、`page.route.ts`、`spaces/stats/config.tsx` |
| 页面文件 | 48 | 9.2% | `Index.vue`、`modals/upload/UploadModal.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 144 | 27.6% | `spaces/stats/DocStats.vue`（144） |
| 合计 | 522 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `spaces/stats/DocStats.vue`：手写 144 行；判据：原生元素、插值、v-for、样式。做什么：文档信息、切片统计与命中最多的切片展示（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 文档列表：名称、状态筛选，解析状态标签，解析进度靠自动刷新推进 | forge 配置与插槽 | `config.tsx` |
| 上传文档（页面私有弹窗；上传按钮按身份显示） | forge 配置与插槽 | `config.tsx`、`Index.vue`、`modals/upload/config.tsx`、`modals/upload/UploadModal.vue` |
| 详情区取文档信息与切片统计（列表行状态一变就重拉），查看切片、删除带确认（删除按身份显示） | forge 配置与插槽 | `spaces/stats/config.tsx`、`Index.vue` |
| 文档信息、切片统计与命中最多的切片展示 | 手写 | `spaces/stats/DocStats.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`（`mode` 自动档）
├─ `#top`：`PathSteps`（路径步骤条）
├─ 列表：`listLayoutProps`（`knowledgeDocList`；`isAutoRefresh` 自动刷新）
│  ├─ 搜索：`searchList`（名称、状态 `FormSelect`）
│  ├─ 列：`fullColumns` / `narrowColumns`（状态 `ElTag`、类型、大小、切片数）
│  └─ 工具栏：`toolbar` 上传文档 → `openUpload`（`show` 按 `knowledgeManage` 过滤）
├─ 详情：`#detail`（作用域 `record`、`refreshList`）
│  └─ 空间 `DocStats`（spaces/stats）：`ViewLayout`（`knowledgeDocStats`；`refreshToken` 跟列表行状态变化）
│     ├─ 工具条：`leftExtraButtons` 查看切片 → `goChunks`、删除（`confirmConfig` 确认 → `knowledgeDocDelete`）
│     └─ 默认槽：`ElDescriptions` 文档信息、`ElStatistic` 切片统计、命中最多的切片
└─ 页面私有弹窗：`modals`（遥控器 v-model:modalRemote）
   └─ `UploadModal`：`ModalForm`（文件 `FormUpload`、名称）→ `knowledgeDocCreate`
```
