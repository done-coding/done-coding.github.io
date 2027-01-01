# 会话记录

已结束会话的记录与质检（`/service/records`）。列表按坐席、满意度、结束日期筛选，当前页可导出 CSV；选中一条，详情先回放会话概要与完整对话，下面是质检打分表单（综合评分、问题标签、评语），固定底边「保存打分」。只读身份看得到记录与打分，但表单只读、保存按钮隐藏。数据来自浏览器里的模拟后端（MSW 内存数据，刷新即复位），对话与满意度都是演示用的虚构内容。

- 页面级组件选 `AppPageListDetailLayout`，`mode` 自动档：宽屏分栏、窄屏抽屉。
- 打分表单是 `FormMain` 配置，表单数据同引用绑定；`detailApi` 取到详情时按已保存的打分回填，换一条记录即换成那一条的打分。
- 保存是对「当前这一条」的操作，放 `#detailBottom`；按钮用 `ActionBtn` 加 `v-permission` 指令按 `serviceReview` 权限码隐藏，保存成功后重读详情并刷新列表里的「质检」列。
- 对话回放复用 agent kit 的 `AiMessageList`（受控展示，不碰 IndexedDB 与 SSE）。
- 在「处理一次访客咨询」路径的第 2 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。
- 智能助手的话在回放里以加粗前缀区分。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 280 | 69.1% | `config.tsx`、`page.route.ts` |
| 页面文件 | 37 | 9.1% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 88 | 21.7% | `components/RecordReplay.vue`（88） |
| 合计 | 405 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/RecordReplay.vue`：手写 88 行；判据：原生元素、插值、样式、脚本逻辑。做什么：完整对话回放（forge-kit）；会话概要与回放排版（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 会话记录列表与筛选（坐席、满意度、结束日期） | forge 配置与插槽 | `config.tsx` |
| 导出 CSV | forge 配置与插槽 | `config.tsx` |
| 质检打分表单与保存（只读身份表单只读、保存隐藏） | forge 配置与插槽 | `config.tsx`、`Index.vue` |
| 完整对话回放 | forge-kit | `components/RecordReplay.vue` |
| 会话概要与回放排版 | 手写 | `components/RecordReplay.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`（`mode` 自动档）
├─ `#top`：`PathSteps`（路径步骤条）
├─ 列表：`listLayoutProps`（按实际档位给配置，分栏时只留访客、满意度、质检三列）
│  ├─ 搜索：`searchList`（坐席 `FormSelect` 取 `serviceAgents`、满意度、结束日期 `ElDatePicker`）
│  ├─ 列：`fullColumns` / `narrowColumns`（满意度 `ElRate`、质检 `ElTag`）
│  └─ 工具栏：`toolbar` 导出 CSV → `exportCSV`
├─ 详情：`detailApi`（取详情并回填 `reviewData`）+ `detailTitle` → `#detail`
│  ├─ `RecordReplay`（components：`ElDescriptions` 会话概要 + `AiMessageList` 完整对话）
│  └─ 质检打分：`FormMain`（`reviewFormProps`：综合评分 `ElRate`、问题标签、评语；没有 `serviceReview` 时只读）
└─ 固定底边：`#detailBottom` → `ActionBtn`（v-permission 隐藏只读身份）→ `saveReview` → `serviceReviewSave`
```
