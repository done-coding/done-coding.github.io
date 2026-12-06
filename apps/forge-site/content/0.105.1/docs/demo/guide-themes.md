# 换主题连导航都能换

「看它是怎么做出来的」入口下的主题页（`/how/themes`）：所有页面的配置一行不改，点一张卡片整站当场换主题。卡片按「默认、两套旗舰、其余」排——默认排第一；旗舰是三联工作室（对话工作台：左导航、中主体、右栏常驻上下文）与座舱·液墨（运营座舱：一级导航上顶栏、侧栏列当前段、右栏上下文、底部状态条）；其余是没毛病、一眼分得出的小卡片。每张卡片标出它换的是配色、配色加布局尺寸，还是整个外壳（连导航结构），并写一句适合什么场景。页面下方是在当前主题上现场调色（原顶栏「能力演示」里的主题定制）。

- 切换走 `bridge.theme.setStyle`，风格由 forge 持久化，刷新后保持。主题插件里的风格一套不删；演示只选装上页的 14 套（见 `config/theme-plugin.ts` 的选法）。
- 缩略图是各主题下坐席工作台的截图，由 `pnpm -F @done-coding/forge-demo-studio theme:thumbs` 走本页卡片逐个切换后重拍（先起开发服务）。
- 问答页与坐席工作台在带右栏的主题里把引用来源、访客信息放进应用右栏（`components/business/page-aside`），三栏由此立起来；其余主题留在页面里。
- 调色：亮暗两套各六种色，改动经 `bridge.update("APP_THEME_CONFIG")` 即时作用于全站，只在当前会话有效；可导出成风格预设 JSON、可恢复原值。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 136 | 20.8% | `config.tsx`、`page.route.ts` |
| 页面文件 | 0 | 0.0% | — |
| 粘合 | 0 | 0.0% | — |
| 手写 | 519 | 79.2% | `components/ThemeCard.vue`（135）、`components/ThemeColorRow.vue`（71）、`components/ThemeCustomizer.vue`（119）、`Index.vue`（85）、`theme-customize.ts`（109） |
| 合计 | 655 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/ThemeCard.vue`：手写 135 行；判据：原生元素、插值、样式、脚本逻辑。做什么：主题卡片：缩略图、名称、换的是配色 / 布局尺寸 / 整个外壳与导航结构、一句适合场景、使用中标记（手写）
- `components/ThemeColorRow.vue`：手写 71 行；判据：原生元素、插值、样式、脚本逻辑。做什么：在当前主题上现场调色（原顶栏主题定制并进主题页）：亮暗两套即时生效，导出风格预设 JSON、恢复风格原值（手写）
- `components/ThemeCustomizer.vue`：手写 119 行；判据：原生元素、插值、v-for、样式、脚本逻辑。做什么：在当前主题上现场调色（原顶栏主题定制并进主题页）：亮暗两套即时生效，导出风格预设 JSON、恢复风格原值（手写）
- `Index.vue`：手写 85 行；判据：原生元素、v-for、样式。做什么：页面排布：标题与说明、默认与旗舰大卡片、其余小卡片网格、调色区（手写）
- `theme-customize.ts`：手写 109 行；判据：脚本逻辑。做什么：在当前主题上现场调色（原顶栏主题定制并进主题页）：亮暗两套即时生效，导出风格预设 JSON、恢复风格原值（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 主题页容器：默认排第一、两套旗舰在前、其余做小卡片，点卡片整站切换主题（风格持久化） | forge 配置与插槽 | `config.tsx`、`page.route.ts` |
| 页面排布：标题与说明、默认与旗舰大卡片、其余小卡片网格、调色区 | 手写 | `Index.vue` |
| 主题卡片：缩略图、名称、换的是配色 / 布局尺寸 / 整个外壳与导航结构、一句适合场景、使用中标记 | 手写 | `components/ThemeCard.vue` |
| 在当前主题上现场调色（原顶栏主题定制并进主题页）：亮暗两套即时生效，导出风格预设 JSON、恢复风格原值 | 手写 | `theme-customize.ts`、`components/ThemeCustomizer.vue`、`components/ThemeColorRow.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered`、`contentMaxWidth`）
└─ 默认插槽
   ├─ 标题与说明
   ├─ `ThemeCard` × 3（默认 + 两套旗舰，大卡片）
   ├─ `ThemeCard` × 12（其余，小卡片）
   └─ `ThemeCustomizer`（在当前主题上调色：`ThemeColorRow` × 6，恢复 / 导出配置）
```
