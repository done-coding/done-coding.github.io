# 用量与成本

模型调用的用量与成本看板（`/ops/usage`）。顶部按时间范围（近 7 / 14 / 30 天）与模型筛选，下面是汇总数字（调用次数、tokens、费用、日均费用）、按日趋势（调用次数柱 + 费用折线）、按模型的 tokens 占比与费用排行。数据为模拟（说明写在页面登记的 `mock` 里，顶栏「模拟数据」标记点开可见）：调用量与费用由浏览器里的模拟后端（MSW）按固定公式生成，不对应真实计费，也没有接模型网关。

- 页面级组件选 `AppPage`：看板不是列表也不是单条详情。筛选用 forge 的 `FormSearch`（纯搜索区、不带表格的用法），选择即查询；四块卡片都是 forge 的 `ViewLayout`，各自经 `api` 取数，改筛选时换 `params` 并动 `refreshToken`，四块一起重拉。
- 图表用 ECharts + vue-echarts（SVG 渲染），只放在 `ViewLayout` 的插槽里；选项构造是纯函数（`components/usage-chart-option.ts`，旁边有单测），颜色取 forge bridge 的当前主题色 `themeColors`，切换风格或深浅色自动跟随。
- 汇总数字用 Element Plus 的 `ElStatistic`；看板栅格（汇总占满一行、图表按宽度自动分列）forge 没有现成容器，写在 `components/UsageBoard.vue` 的样式里。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 97 | 25.8% | `config.tsx`、`page.route.ts` |
| 页面文件 | 39 | 10.4% | `Index.vue` |
| 粘合 | 175 | 46.5% | `components/usage-chart-option.ts`（127）、`components/UsageChart.vue`（48） |
| 手写 | 65 | 17.3% | `components/UsageBoard.vue`（24）、`components/UsageSummary.vue`（41） |
| 合计 | 376 | 100% | |

第三方库（自身代码不计行）：`echarts`、`vue-echarts`。

手写与粘合的是什么：

- `components/usage-chart-option.ts`：粘合 127 行；判据：脚本逻辑。做什么：用量图表：ECharts 按日趋势、按模型占比、费用排行，颜色取 forge 当前主题色、随风格与深浅色切换（第三方成熟库 vue-echarts）
- `components/UsageBoard.vue`：手写 24 行；判据：原生元素、样式。做什么：看板栅格排版：汇总占满一行，图表卡片按宽度自动分列（手写）
- `components/UsageChart.vue`：粘合 48 行；判据：脚本逻辑。做什么：用量图表：ECharts 按日趋势、按模型占比、费用排行，颜色取 forge 当前主题色、随风格与深浅色切换（第三方成熟库 vue-echarts）
- `components/UsageSummary.vue`：手写 41 行；判据：原生元素、v-for、样式、脚本逻辑。做什么：汇总数字（用 Element Plus ElStatistic）（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 看板容器、时间范围与模型筛选、各卡片取数（改筛选一起重拉） | forge 配置与插槽 | `config.tsx`、`Index.vue` |
| 汇总数字（用 Element Plus ElStatistic） | 手写 | `components/UsageSummary.vue` |
| 看板栅格排版：汇总占满一行，图表卡片按宽度自动分列 | 手写 | `components/UsageBoard.vue` |
| 用量图表：ECharts 按日趋势、按模型占比、费用排行，颜色取 forge 当前主题色、随风格与深浅色切换 | 第三方成熟库 vue-echarts | `components/UsageChart.vue`、`components/usage-chart-option.ts` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`
├─ 页面外框：`#top` → `FormSearch`（`search`：时间范围、模型 `getOptions` 取 `opsModelConfigDetail`）→ `onSearch` 换 `query` 并动 `refreshToken`
└─ 默认插槽：`UsageBoard`（components：看板栅格）
   ├─ `#summary` → `ViewLayout`（`cards.summary`，`opsUsageSummary`）→ `UsageSummary`（`ElStatistic` × 4）
   ├─ `ViewLayout`（`cards.trend`，`opsUsageDaily`）→ `UsageChart` 趋势（`opsUsageTrendOption`）
   ├─ `ViewLayout`（`cards.share`，`opsUsageByModel`）→ `UsageChart` 占比（`opsUsageShareOption`）
   └─ `ViewLayout`（`cards.rank`，`opsUsageByModel`）→ `UsageChart` 排行（`opsUsageRankOption`）
      └─ `UsageChart`（components：`VChart`，颜色取 `themeColors`）
```
