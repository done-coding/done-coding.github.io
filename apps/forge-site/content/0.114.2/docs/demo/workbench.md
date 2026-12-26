# 工作台

内容生产组的第一页（`/workbench`）。顶部通栏是公告与快速新建，下面是四个统计数字、近两周产出趋势与最近 5 条生成任务。快速新建拉起全局弹窗 `quickCreate`，建好后进稿件编辑页；点任务标题或「查看全部」去生成任务页。

- 页面级组件选 `AppPageDetail` 且不传 `detailApi`：三块数据各自取，组件直接渲染 `#detail`。
- 统计数字用 Element Plus 的 `ElStatistic`；趋势图用 ECharts + vue-echarts（SVG 渲染），外框与标题是 forge 的 `ViewLayout`，图表只在它的插槽里；颜色取 forge bridge 的当前主题色 `themeColors`，切换风格或深浅色自动跟随。
- 最近任务是 `embedded` 的 `AppPageListDetailLayout`（单栏，不分页，取前 5 条）。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 161 | 42.7% | `config.tsx`、`page.route.ts`、`spaces/recent-tasks/config.tsx` |
| 页面文件 | 11 | 2.9% | `spaces/recent-tasks/RecentTasks.vue` |
| 粘合 | 72 | 19.1% | `components/trend-chart-option.ts`（44）、`components/TrendChart.vue`（28） |
| 手写 | 133 | 35.3% | `components/StatCards.vue`（45）、`Index.vue`（88） |
| 合计 | 377 | 100% | |

第三方库（自身代码不计行）：`echarts`、`vue-echarts`。

手写与粘合的是什么：

- `components/StatCards.vue`：手写 45 行；判据：原生元素、v-for、样式、脚本逻辑。做什么：统计数字卡与栅格排版（用 Element Plus ElStatistic）（手写）
- `components/trend-chart-option.ts`：粘合 44 行；判据：脚本逻辑。做什么：近两周产出趋势图：ECharts 折线，颜色取 forge 当前主题色、随风格与深浅色切换（第三方成熟库 vue-echarts）
- `components/TrendChart.vue`：粘合 28 行；判据：脚本逻辑。做什么：近两周产出趋势图：ECharts 折线，颜色取 forge 当前主题色、随风格与深浅色切换（第三方成熟库 vue-echarts）
- `Index.vue`：手写 88 行；判据：原生元素、插值、样式。做什么：公告条与快速新建（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 统计数字卡与栅格排版（用 Element Plus ElStatistic） | 手写 | `components/StatCards.vue` |
| 近两周产出趋势图：ECharts 折线，颜色取 forge 当前主题色、随风格与深浅色切换 | 第三方成熟库 vue-echarts | `components/TrendChart.vue`、`components/trend-chart-option.ts` |
| 最近任务（嵌入式列表详情） | forge 配置与插槽 | `spaces/recent-tasks/config.tsx` |
| 公告条与快速新建 | 手写 | `Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageDetail`（不传 detailApi）
├─ 页面外框：`#top`（公告 `workbenchAnnouncement` + 快速新建 `ActionBtn` → `quickCreate` → 全局弹窗 `quickCreate`）
└─ 内容：`#detail`
   ├─ `StatCards`（`ElStatistic` × 4，`workbenchStats`）
   ├─ `ViewLayout`（标题「近两周产出」，只作容器）→ `TrendChart`（ECharts 折线，颜色取 `themeColors`，`workbenchTrend`）
   └─ 空间 `RecentTasks`：`AppPageListDetailLayout`（`embedded`）
      └─ `listLayoutProps`（`taskList`、`columns`、`toolbar`「查看全部」、`tableMainProps` 取 5 条）
```
